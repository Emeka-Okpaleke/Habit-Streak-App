/**
 * Hook for streak calculation and management logic
 */
import { isToday, isYesterday, shouldStreakContinue } from '../utils/date';

/**
 * Custom hook that provides streak logic utilities
 * @param {string} lastCheckInDate - Last check-in date in YYYY-MM-DD format
 * @param {number} currentStreak - Current streak count
 * @returns {Object} Streak logic utilities
 */
export const useStreakLogic = (lastCheckInDate, currentStreak) => {
  /**
   * Check if user has already completed today's check-in
   */
  const isCompletedToday = isToday(lastCheckInDate);

  /**
   * Check if streak should be reset (missed more than a day)
   */
  const shouldResetStreak = () => {
    if (!lastCheckInDate) return false; // No previous check-in, no reset needed
    return !shouldStreakContinue(lastCheckInDate);
  };

  /**
   * Calculate what the streak should be based on last check-in
   * Returns 0 if streak should reset, otherwise returns current streak
   */
  const getValidStreak = () => {
    if (shouldResetStreak()) {
      return 0;
    }
    return currentStreak;
  };

  /**
   * Check if the user completed yesterday (streak in danger if not today)
   */
  const wasYesterday = isYesterday(lastCheckInDate);

  /**
   * Get streak status message
   */
  const getStreakStatus = () => {
    if (isCompletedToday) {
      return 'completed';
    }
    if (shouldResetStreak() && lastCheckInDate) {
      return 'broken';
    }
    if (wasYesterday) {
      return 'active';
    }
    return 'new';
  };

  return {
    isCompletedToday,
    shouldResetStreak: shouldResetStreak(),
    getValidStreak,
    wasYesterday,
    streakStatus: getStreakStatus(),
  };
};

export default useStreakLogic;
