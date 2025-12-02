/**
 * RankCard Component
 * Displays current rank with progress bar
 */
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, spacing, borderRadius, shadows } from '../../styles';

const RankCard = ({ rank, points }) => {
  const progressToNext = rank.next ? (points / rank.next) * 100 : 100;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.rankEmoji}>{rank.emoji}</Text>
        <View style={styles.rankInfo}>
          <Text style={styles.rankLabel}>Current Rank</Text>
          <Text style={[styles.rankName, { color: rank.color }]}>{rank.name}</Text>
        </View>
        <View style={styles.pointsBadge}>
          <Text style={styles.pointsValue}>{points}</Text>
          <Text style={styles.pointsLabel}>pts</Text>
        </View>
      </View>
      
      {rank.next && (
        <View style={styles.progressSection}>
          <View style={styles.progressBar}>
            <View style={[styles.progressFill, { width: `${Math.min(progressToNext, 100)}%` }]} />
          </View>
          <Text style={styles.progressText}>{rank.next - points} pts to next rank</Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.card,
    borderRadius: borderRadius.xl,
    padding: spacing.lg,
    ...shadows.medium,
  },
  header: {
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
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  rankName: {
    fontSize: 22,
    fontWeight: '700',
    marginTop: 2,
  },
  pointsBadge: {
    backgroundColor: colors.points + '20',
    borderRadius: borderRadius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    alignItems: 'center',
  },
  pointsValue: {
    fontSize: 20,
    fontWeight: '700',
    color: '#F59E0B',
  },
  pointsLabel: {
    fontSize: 10,
    color: colors.textMuted,
    textTransform: 'uppercase',
  },
  progressSection: {
    marginTop: spacing.md,
  },
  progressBar: {
    height: 8,
    backgroundColor: colors.backgroundDark,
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
});

export default RankCard;
