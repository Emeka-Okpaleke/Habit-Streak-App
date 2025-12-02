/**
 * AvatarSection Component
 * Displays the avatar and motivation text on HomeScreen
 */
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, spacing, shadows } from '../../styles';

const AvatarSection = ({ 
  isCompleted, 
  streakJustBroke, 
  currentStreak,
  motivation,
}) => {
  const getAvatarEmoji = () => {
    if (isCompleted) return '🥳';
    if (streakJustBroke) return '😢';
    if (currentStreak > 0) return '😊';
    return '🙂';
  };

  return (
    <View style={styles.container}>
      <View style={[styles.avatarRing, isCompleted && styles.avatarRingCompleted]}>
        <View style={styles.avatarInner}>
          <Text style={styles.avatarEmoji}>{getAvatarEmoji()}</Text>
        </View>
      </View>
      <Text style={styles.motivationText}>{motivation}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    marginVertical: spacing.lg,
  },
  avatarRing: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 4,
    borderColor: colors.primary,
    padding: 4,
    ...shadows.medium,
  },
  avatarRingCompleted: {
    borderColor: colors.success,
  },
  avatarInner: {
    flex: 1,
    borderRadius: 46,
    backgroundColor: colors.card,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarEmoji: {
    fontSize: 48,
  },
  motivationText: {
    fontSize: 16,
    color: colors.textSecondary,
    marginTop: spacing.md,
    fontWeight: '500',
  },
});

export default AvatarSection;
