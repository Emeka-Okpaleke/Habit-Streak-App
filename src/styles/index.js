/**
 * Styles Index
 * Central export for all style-related modules
 */
export { default as colors, gradients } from './colors';
export { commonStyles, spacing, borderRadius, shadows } from './common';

// Screen-specific styles
export { default as historyStyles } from './historyStyles';
export { default as profileStyles } from './profileStyles';
export { default as homeStyles } from './homeStyles';
export { default as onboardingStyles } from './onboardingStyles';
export { 
  default as habitSelectionStyles,
  CARD_WIDTH,
  CARD_HEIGHT,
  CARD_MARGIN,
  SNAP_INTERVAL,
  SIDE_PADDING,
} from './habitSelectionStyles';
