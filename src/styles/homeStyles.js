/**
 * Home Screen Styles
 */
import { StyleSheet } from 'react-native';
import colors from './colors';
import { spacing, borderRadius, shadows } from './common';

export const homeStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: spacing.lg,
  },
  
  // Header
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: spacing.md,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.card,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadows.small,
    flexShrink: 0,
  },
  backIcon: {
    fontSize: 20,
    color: colors.primary,
    fontWeight: '600',
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    flexShrink: 0,
  },
  headerButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.card,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadows.small,
  },
  headerButtonIcon: {
    fontSize: 16,
  },
  
  // Habit Pill
  habitPill: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    paddingHorizontal: spacing.sm,
    paddingVertical: 8,
    borderRadius: 20,
    marginHorizontal: spacing.sm,
    maxWidth: '50%',
    ...shadows.small,
  },
  habitIcon: {
    fontSize: 18,
    marginRight: spacing.xs,
  },
  habitName: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.textPrimary,
    flexShrink: 1,
  },
  habitCount: {
    fontSize: 12,
    color: colors.textMuted,
    flexShrink: 0,
  },
  
  // Habit Switcher
  habitSwitcher: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.md,
    marginBottom: spacing.sm,
  },
  switchButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.card,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadows.small,
  },
  switchButtonDisabled: {
    opacity: 0.3,
  },
  switchButtonText: {
    fontSize: 22,
    color: colors.primary,
    fontWeight: '300',
  },
  habitDots: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
  },
  habitDot: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.card,
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 6,
    borderWidth: 2,
    borderColor: colors.border,
  },
  habitDotActive: {
    borderColor: colors.primary,
    borderWidth: 3,
  },
  habitDotCompleted: {
    backgroundColor: colors.successLight,
    borderColor: colors.success,
  },
  habitDotIcon: {
    fontSize: 18,
  },
  
  // Avatar Section
  avatarSection: {
    alignItems: 'center',
    paddingVertical: spacing.lg,
  },
  avatarRing: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 4,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.md,
  },
  avatarRingCompleted: {
    borderColor: colors.success,
    borderWidth: 5,
  },
  avatarInner: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: colors.card,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadows.medium,
  },
  avatarEmoji: {
    fontSize: 50,
  },
  motivationText: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.textPrimary,
    textAlign: 'center',
  },
  
  // Rank Card
  rankCard: {
    backgroundColor: colors.card,
    borderRadius: borderRadius.xl,
    padding: spacing.lg,
    marginBottom: spacing.md,
    ...shadows.medium,
  },
  rankHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rankEmoji: {
    fontSize: 40,
    marginRight: spacing.md,
  },
  rankInfo: {
    flex: 1,
  },
  rankLabel: {
    fontSize: 12,
    color: colors.textMuted,
    marginBottom: 2,
  },
  rankName: {
    fontSize: 20,
    fontWeight: '700',
  },
  pointsBadge: {
    backgroundColor: colors.background,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.xl,
    alignItems: 'center',
  },
  pointsValue: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.primary,
  },
  pointsLabel: {
    fontSize: 10,
    color: colors.textMuted,
  },
  progressSection: {
    marginTop: spacing.md,
  },
  progressBar: {
    height: 8,
    backgroundColor: '#F0F0F0',
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: colors.primary,
    borderRadius: 4,
  },
  progressText: {
    fontSize: 12,
    color: colors.textMuted,
    marginTop: spacing.sm,
    textAlign: 'center',
  },
  
  // Stats Grid
  statsGrid: {
    flexDirection: 'row',
    marginBottom: spacing.md,
  },
  statCard: {
    flex: 1,
    backgroundColor: colors.card,
    borderRadius: borderRadius.xl,
    padding: spacing.lg,
    alignItems: 'center',
    marginHorizontal: 6,
    ...shadows.small,
  },
  statIconBg: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.md,
  },
  statIcon: {
    fontSize: 24,
  },
  statValue: {
    fontSize: 28,
    fontWeight: '700',
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  statLabel: {
    fontSize: 12,
    color: colors.textMuted,
  },
  
  // Milestones
  milestonesCard: {
    backgroundColor: colors.card,
    borderRadius: borderRadius.xl,
    padding: spacing.lg,
    marginBottom: spacing.md,
    ...shadows.small,
  },
  milestonesTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  milestonesRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  milestone: {
    alignItems: 'center',
  },
  milestoneCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#F5F5F5',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: colors.border,
  },
  milestoneReached: {
    backgroundColor: colors.success,
    borderColor: colors.success,
  },
  milestoneNumber: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.textMuted,
  },
  milestoneNumberReached: {
    color: colors.textLight,
  },
  milestoneCheck: {
    fontSize: 10,
    color: colors.success,
    marginTop: spacing.xs,
  },
  
  // Check-in Button
  checkInButton: {
    backgroundColor: colors.primary,
    borderRadius: borderRadius.xl,
    paddingVertical: spacing.lg,
    alignItems: 'center',
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 8,
  },
  checkInButtonCompleted: {
    backgroundColor: colors.success,
    shadowColor: colors.success,
  },
  checkInButtonPressed: {
    transform: [{ scale: 0.98 }],
    opacity: 0.9,
  },
  checkInEmoji: {
    fontSize: 32,
    marginBottom: spacing.xs,
  },
  checkInText: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.textLight,
  },
  checkInReward: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.8)',
    marginTop: spacing.xs,
  },
});

export default homeStyles;
