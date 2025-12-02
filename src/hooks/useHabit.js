/**
 * Main habit management hook
 * Handles multiple habit state, persistence, and check-in logic
 */
import { useState, useEffect, useCallback } from 'react';
import { loadHabitData, saveHabitData, clearHabitData, defaultHabitData, defaultHabitProgress } from '../utils/storage';
import { getDateString, isToday, shouldStreakContinue } from '../utils/date';

const POINTS_PER_CHECKIN = 10;

export const useHabit = () => {
  const [habitData, setHabitData] = useState(defaultHabitData);
  const [isLoading, setIsLoading] = useState(true);
  const [showConfetti, setShowConfetti] = useState(false);
  const [brokenStreakHabits, setBrokenStreakHabits] = useState([]);

  // Load data from storage on mount
  useEffect(() => {
    const initializeData = async () => {
      setIsLoading(true);
      let data = await loadHabitData();
      console.log('📦 Loaded data from storage:', JSON.stringify(data, null, 2));
      
      // Migrate old single-habit data to new format
      if (data.selectedHabit && !data.selectedHabits) {
        const migratedData = {
          selectedHabits: [data.selectedHabit],
          habitProgress: {
            [data.selectedHabit.id]: {
              streak: data.streak || 0,
              lastCheckInDate: data.lastCheckInDate,
              history: data.history || [],
            },
          },
          totalPoints: data.points || 0,
        };
        data = migratedData;
        await saveHabitData(data);
      }
      
      // Ensure data has required fields
      if (!data.selectedHabits) data.selectedHabits = [];
      if (!data.habitProgress) data.habitProgress = {};
      if (!data.totalPoints) data.totalPoints = 0;
      
      // Check each habit's streak
      const brokenHabits = [];
      for (const habitId of Object.keys(data.habitProgress)) {
        const progress = data.habitProgress[habitId];
        if (progress.lastCheckInDate && !shouldStreakContinue(progress.lastCheckInDate)) {
          if (progress.streak > 0) {
            brokenHabits.push(habitId);
          }
          data.habitProgress[habitId] = { ...progress, streak: 0 };
        }
      }
      
      if (brokenHabits.length > 0) {
        setBrokenStreakHabits(brokenHabits);
        await saveHabitData(data);
      }
      
      setHabitData(data);
      setIsLoading(false);
    };

    initializeData();
  }, []);

  // Save data whenever it changes (except during initial load)
  useEffect(() => {
    if (!isLoading) {
      saveHabitData(habitData);
    }
  }, [habitData, isLoading]);

  /**
   * Add a habit to selected habits
   */
  const addHabit = useCallback((habit) => {
    setHabitData((prev) => {
      // Don't add if already exists
      if (prev.selectedHabits.some(h => h.id === habit.id)) {
        return prev;
      }
      return {
        ...prev,
        selectedHabits: [...prev.selectedHabits, habit],
        habitProgress: {
          ...prev.habitProgress,
          [habit.id]: prev.habitProgress[habit.id] || { ...defaultHabitProgress },
        },
      };
    });
  }, []);

  /**
   * Remove a habit from selected habits
   */
  const removeHabit = useCallback((habitId) => {
    setHabitData((prev) => ({
      ...prev,
      selectedHabits: prev.selectedHabits.filter(h => h.id !== habitId),
    }));
  }, []);

  /**
   * Select multiple habits at once (replaces all)
   */
  const selectHabits = useCallback((habits) => {
    setHabitData((prev) => {
      const newProgress = { ...prev.habitProgress };
      habits.forEach(habit => {
        if (!newProgress[habit.id]) {
          // Brand new habit - start fresh
          newProgress[habit.id] = { ...defaultHabitProgress };
        } else {
          // Existing habit - validate data integrity
          const progress = newProgress[habit.id];
          const lastDate = progress.lastCheckInDate;
          const history = progress.history || [];
          
          // If lastCheckInDate doesn't exist in history, it's corrupted - reset it
          if (lastDate && !history.includes(lastDate)) {
            console.log(`⚠️ Corrupted data for ${habit.id}: lastCheckInDate ${lastDate} not in history. Clearing.`);
            newProgress[habit.id] = {
              ...progress,
              lastCheckInDate: history.length > 0 ? history[history.length - 1] : null,
            };
          }
        }
        // Debug: Log what's being set
        console.log(`📊 Habit ${habit.id}: lastCheckIn=${newProgress[habit.id].lastCheckInDate}, streak=${newProgress[habit.id].streak}, history=${newProgress[habit.id].history?.length || 0}`);
      });
      return {
        ...prev,
        selectedHabits: habits,
        habitProgress: newProgress,
      };
    });
  }, []);

  /**
   * Check if a specific habit is completed today
   */
  const isHabitCompletedToday = useCallback((habitId) => {
    const progress = habitData.habitProgress[habitId];
    return progress ? isToday(progress.lastCheckInDate) : false;
  }, [habitData.habitProgress]);

  /**
   * Get progress for a specific habit
   */
  const getHabitProgress = useCallback((habitId) => {
    return habitData.habitProgress[habitId] || { ...defaultHabitProgress };
  }, [habitData.habitProgress]);

  /**
   * Perform check-in for a specific habit
   */
  const checkInHabit = useCallback((habitId) => {
    const progress = habitData.habitProgress[habitId];
    if (progress && isToday(progress.lastCheckInDate)) {
      return false; // Already checked in today
    }

    const today = getDateString();
    
    setHabitData((prev) => {
      const currentProgress = prev.habitProgress[habitId] || { ...defaultHabitProgress };
      return {
        ...prev,
        totalPoints: prev.totalPoints + POINTS_PER_CHECKIN,
        habitProgress: {
          ...prev.habitProgress,
          [habitId]: {
            streak: currentProgress.streak + 1,
            lastCheckInDate: today,
            history: [...currentProgress.history, today],
          },
        },
      };
    });

    // Trigger confetti
    setShowConfetti(true);
    setTimeout(() => setShowConfetti(false), 3000);

    // Clear from broken streak habits
    setBrokenStreakHabits(prev => prev.filter(id => id !== habitId));

    return true;
  }, [habitData.habitProgress]);

  /**
   * Reset all habit data (both state and storage)
   */
  const resetData = useCallback(async () => {
    console.log('🔄 Resetting all habit data...');
    // Clear storage first
    await clearHabitData();
    // Reset to completely empty state
    const freshData = {
      selectedHabits: [],
      habitProgress: {},
      totalPoints: 0,
    };
    setHabitData(freshData);
    setBrokenStreakHabits([]);
    console.log('✅ Reset complete - all data cleared');
  }, []);

  /**
   * Clear broken streak notification
   */
  const acknowledgeBrokenStreaks = useCallback(() => {
    setBrokenStreakHabits([]);
  }, []);

  /**
   * Get total streak (sum of all habit streaks)
   */
  const getTotalStreak = useCallback(() => {
    return Object.values(habitData.habitProgress).reduce((sum, p) => sum + p.streak, 0);
  }, [habitData.habitProgress]);

  /**
   * Get highest streak among all habits
   */
  const getHighestStreak = useCallback(() => {
    const streaks = Object.values(habitData.habitProgress).map(p => p.streak);
    return streaks.length > 0 ? Math.max(...streaks) : 0;
  }, [habitData.habitProgress]);

  /**
   * Get number of habits completed today
   */
  const getCompletedTodayCount = useCallback(() => {
    return Object.values(habitData.habitProgress).filter(p => isToday(p.lastCheckInDate)).length;
  }, [habitData.habitProgress]);

  // Legacy compatibility - get first selected habit
  const selectedHabit = habitData.selectedHabits[0] || null;
  
  // Legacy compatibility - check if primary habit is completed
  const isCompletedToday = selectedHabit ? isHabitCompletedToday(selectedHabit.id) : false;
  
  // Legacy compatibility
  const streak = selectedHabit ? getHabitProgress(selectedHabit.id).streak : 0;
  const history = selectedHabit ? getHabitProgress(selectedHabit.id).history : [];

  return {
    // Multi-habit state
    selectedHabits: habitData.selectedHabits,
    habitProgress: habitData.habitProgress,
    totalPoints: habitData.totalPoints,
    brokenStreakHabits,
    
    // Legacy single-habit compatibility
    selectedHabit,
    points: habitData.totalPoints,
    streak,
    history,
    isCompletedToday,
    
    // Loading & UI state
    isLoading,
    showConfetti,
    streakJustBroke: brokenStreakHabits.length > 0,
    
    // Multi-habit actions
    addHabit,
    removeHabit,
    selectHabits,
    checkInHabit,
    isHabitCompletedToday,
    getHabitProgress,
    getTotalStreak,
    getHighestStreak,
    getCompletedTodayCount,
    
    // Legacy actions
    selectHabit: addHabit,
    checkIn: () => selectedHabit && checkInHabit(selectedHabit.id),
    
    // Common actions
    resetData,
    acknowledgeStreakBroke: acknowledgeBrokenStreaks,
  };
};

export default useHabit;
