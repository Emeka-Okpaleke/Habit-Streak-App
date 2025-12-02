/**
 * HabitSwitcher Component
 * Navigation dots and arrows for switching between habits
 */
import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import * as Haptics from 'expo-haptics';
import { useSoundContext } from '../../context/SoundContext';
import { colors, spacing, borderRadius, shadows } from '../../styles';

const HabitSwitcher = ({ 
  habits, 
  currentIndex, 
  onIndexChange,
  isHabitCompleted,
}) => {
  const { playClick } = useSoundContext();

  const handlePrev = () => {
    if (currentIndex > 0) {
      playClick();
      onIndexChange(currentIndex - 1);
      Haptics.selectionAsync();
    }
  };

  const handleNext = () => {
    if (currentIndex < habits.length - 1) {
      playClick();
      onIndexChange(currentIndex + 1);
      Haptics.selectionAsync();
    }
  };

  const handleDotPress = (index) => {
    playClick();
    onIndexChange(index);
    Haptics.selectionAsync();
  };

  if (habits.length <= 1) return null;

  return (
    <View style={styles.container}>
      <Pressable 
        onPress={handlePrev} 
        style={[styles.switchButton, currentIndex === 0 && styles.switchButtonDisabled]}
      >
        <Text style={styles.switchButtonText}>‹</Text>
      </Pressable>
      
      <View style={styles.dotsContainer}>
        {habits.map((habit, index) => (
          <Pressable 
            key={habit.id} 
            onPress={() => handleDotPress(index)}
            style={[
              styles.dot,
              index === currentIndex && styles.dotActive,
              isHabitCompleted(habit.id) && styles.dotCompleted,
            ]}
          >
            <Text style={styles.dotIcon}>{habit.icon}</Text>
          </Pressable>
        ))}
      </View>
      
      <Pressable 
        onPress={handleNext} 
        style={[styles.switchButton, currentIndex === habits.length - 1 && styles.switchButtonDisabled]}
      >
        <Text style={styles.switchButtonText}>›</Text>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  switchButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.card,
    justifyContent: 'center',
    alignItems: 'center',
    ...shadows.small,
  },
  switchButtonDisabled: {
    opacity: 0.4,
  },
  switchButtonText: {
    fontSize: 24,
    color: colors.textPrimary,
    fontWeight: '300',
  },
  dotsContainer: {
    flexDirection: 'row',
    marginHorizontal: spacing.md,
  },
  dot: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.card,
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 4,
    borderWidth: 2,
    borderColor: 'transparent',
    ...shadows.small,
  },
  dotActive: {
    borderColor: colors.primary,
    transform: [{ scale: 1.1 }],
  },
  dotCompleted: {
    backgroundColor: colors.successLight,
    borderColor: colors.success,
  },
  dotIcon: {
    fontSize: 16,
  },
});

export default HabitSwitcher;
