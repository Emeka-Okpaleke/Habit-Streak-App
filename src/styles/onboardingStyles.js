/**
 * Onboarding Screen Styles
 */
import { StyleSheet, Dimensions } from 'react-native';
import colors from './colors';
import { spacing, borderRadius, shadows } from './common';

const { width } = Dimensions.get('window');

export const onboardingStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.card,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.sm,
  },
  skipButton: {
    padding: spacing.sm,
  },
  skipText: {
    fontSize: 16,
    color: colors.textMuted,
  },
  slide: {
    width: width,
    flex: 1,
    alignItems: 'center',
    paddingTop: 40,
  },
  illustrationContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  illustrationBg: {
    width: width * 0.7,
    height: width * 0.7,
    borderRadius: width * 0.35,
    alignItems: 'center',
    justifyContent: 'center',
  },
  lottie: {
    width: width * 0.5,
    height: width * 0.5,
  },
  textContainer: {
    paddingHorizontal: 40,
    paddingBottom: 40,
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: colors.textPrimary,
    marginBottom: spacing.md,
    textAlign: 'center',
  },
  description: {
    fontSize: 16,
    color: colors.textSecondary,
    textAlign: 'center',
    lineHeight: 24,
  },
  footer: {
    paddingHorizontal: spacing.lg,
    paddingBottom: 40,
  },
  dotsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 30,
  },
  dot: {
    height: 8,
    borderRadius: 4,
    marginHorizontal: spacing.xs,
  },
  nextButton: {
    borderRadius: borderRadius.lg,
    paddingVertical: 18,
    alignItems: 'center',
    ...shadows.medium,
  },
  nextButtonPressed: {
    opacity: 0.9,
    transform: [{ scale: 0.98 }],
  },
  nextButtonText: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.textLight,
  },
});

export default onboardingStyles;
