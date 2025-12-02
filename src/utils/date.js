/**
 * Date utility functions for streak tracking
 */

/**
 * Get today's date as a YYYY-MM-DD string
 * @returns {string} Today's date
 */
export const getDateString = (date = new Date()) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

/**
 * Check if a date string matches today
 * @param {string} dateString - Date in YYYY-MM-DD format
 * @returns {boolean}
 */
export const isToday = (dateString) => {
  if (!dateString) return false;
  return dateString === getDateString();
};

/**
 * Check if a date string matches yesterday
 * @param {string} dateString - Date in YYYY-MM-DD format
 * @returns {boolean}
 */
export const isYesterday = (dateString) => {
  if (!dateString) return false;
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  return dateString === getDateString(yesterday);
};

/**
 * Check if a streak should continue (last check-in was today or yesterday)
 * @param {string} lastCheckInDate - Date in YYYY-MM-DD format
 * @returns {boolean}
 */
export const shouldStreakContinue = (lastCheckInDate) => {
  if (!lastCheckInDate) return false;
  return isToday(lastCheckInDate) || isYesterday(lastCheckInDate);
};

/**
 * Format a date string for display
 * @param {string} dateString - Date in YYYY-MM-DD format
 * @returns {string} Formatted date
 */
export const formatDateForDisplay = (dateString) => {
  if (!dateString) return '';
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  });
};

/**
 * Get the number of days since a date
 * @param {string} dateString - Date in YYYY-MM-DD format
 * @returns {number} Number of days
 */
export const daysSince = (dateString) => {
  if (!dateString) return Infinity;
  const date = new Date(dateString);
  const today = new Date();
  const diffTime = today.getTime() - date.getTime();
  const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
  return diffDays;
};
