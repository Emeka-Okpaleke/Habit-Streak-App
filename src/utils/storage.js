/**
 * AsyncStorage wrapper for habit data persistence
 */
import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = '@habit_streak_data';

/**
 * Default data structure - supports multiple habits
 */
export const defaultHabitData = {
  selectedHabits: [], // Array of selected habit objects
  habitProgress: {}, // { habitId: { streak, lastCheckInDate, history } }
  totalPoints: 0,
};

/**
 * Default progress for a single habit
 */
export const defaultHabitProgress = {
  streak: 0,
  lastCheckInDate: null,
  history: [],
};

/**
 * Save habit data to AsyncStorage
 * @param {Object} data - Habit data to save
 */
export const saveHabitData = async (data) => {
  try {
    const jsonValue = JSON.stringify(data);
    await AsyncStorage.setItem(STORAGE_KEY, jsonValue);
    return true;
  } catch (error) {
    console.error('Error saving habit data:', error);
    return false;
  }
};

/**
 * Load habit data from AsyncStorage
 * @returns {Object} Habit data or default values
 */
export const loadHabitData = async () => {
  try {
    const jsonValue = await AsyncStorage.getItem(STORAGE_KEY);
    if (jsonValue !== null) {
      return JSON.parse(jsonValue);
    }
    return defaultHabitData;
  } catch (error) {
    console.error('Error loading habit data:', error);
    return defaultHabitData;
  }
};

/**
 * Clear all habit data from AsyncStorage
 */
export const clearHabitData = async () => {
  try {
    await AsyncStorage.removeItem(STORAGE_KEY);
    return true;
  } catch (error) {
    console.error('Error clearing habit data:', error);
    return false;
  }
};

/**
 * Update specific fields in habit data
 * @param {Object} updates - Fields to update
 */
export const updateHabitData = async (updates) => {
  try {
    const currentData = await loadHabitData();
    const newData = { ...currentData, ...updates };
    await saveHabitData(newData);
    return newData;
  } catch (error) {
    console.error('Error updating habit data:', error);
    return null;
  }
};
