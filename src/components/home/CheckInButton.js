/**
 * CheckInButton Component
 * Main check-in button with animated press state
 */
import React from 'react';
import { Pressable, Text, StyleSheet } from 'react-native';
import * as Haptics from 'expo-haptics';
import { useSoundContext } from '../../context/SoundContext';
import { colors, spacing, borderRadius, shadows } from '../../styles';

const CheckInButton = ({ 
  isCompleted, 
  onCheckIn,
  pointsReward = 10,
}) => {
  const { playSuccess } = useSoundContext();

  const handlePress = () => {
    if (!isCompleted) {
      playSuccess();
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      onCheckIn?.();
    }
  };

  return (
    <Pressable
      onPress={handlePress}
      disabled={isCompleted}
      style={({ pressed }) => [
        styles.button,
        isCompleted && styles.buttonCompleted,
        pressed && !isCompleted && styles.buttonPressed,
      ]}
    >
      <Text style={styles.emoji}>{isCompleted ? '✓' : '👆'}</Text>
      <Text style={styles.text}>
        {isCompleted ? 'Completed Today!' : 'Check In Now'}
      </Text>
      {!isCompleted && (
        <Text style={styles.reward}>+{pointsReward} pts • +1 streak</Text>
      )}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  button: {
    backgroundColor: colors.primary,
    borderRadius: borderRadius.xl,
    padding: spacing.lg,
    alignItems: 'center',
    marginTop: spacing.lg,
    ...shadows.large,
  },
  buttonCompleted: {
    backgroundColor: colors.success,
  },
  buttonPressed: {
    transform: [{ scale: 0.98 }],
    opacity: 0.9,
  },
  emoji: {
    fontSize: 32,
    marginBottom: spacing.sm,
  },
  text: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.textLight,
  },
  reward: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.8)',
    marginTop: spacing.xs,
  },
});

export default CheckInButton;
