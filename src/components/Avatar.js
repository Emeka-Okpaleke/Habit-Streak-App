/**
 * Avatar component that reacts to streak status
 * Happy when streak is ongoing, sad if streak resets
 */
import React from 'react';
import { View, Text, Animated } from 'react-native';

const Avatar = ({ isHappy = true, streak = 0, isCompletedToday = false }) => {
  // Determine avatar mood
  const getMood = () => {
    if (isCompletedToday) return 'celebrating';
    if (!isHappy) return 'sad';
    if (streak > 0) return 'happy';
    return 'neutral';
  };

  const mood = getMood();

  // Get emoji based on mood
  const getEmoji = () => {
    switch (mood) {
      case 'celebrating':
        return '🥳';
      case 'happy':
        return '😊';
      case 'sad':
        return '😢';
      default:
        return '😐';
    }
  };

  // Get background color based on mood
  const getBackgroundColor = () => {
    switch (mood) {
      case 'celebrating':
        return 'bg-success';
      case 'happy':
        return 'bg-primary';
      case 'sad':
        return 'bg-secondary';
      default:
        return 'bg-textLight';
    }
  };

  // Get message based on mood
  const getMessage = () => {
    switch (mood) {
      case 'celebrating':
        return "Amazing job today!";
      case 'happy':
        return streak > 7 
          ? "You're on fire! 🔥" 
          : "Keep it up!";
      case 'sad':
        return "Let's start fresh!";
      default:
        return "Ready to begin?";
    }
  };

  return (
    <View className="items-center">
      {/* Avatar Circle */}
      <View
        className={`w-32 h-32 rounded-full items-center justify-center ${getBackgroundColor()} shadow-lg`}
      >
        <View className="w-28 h-28 rounded-full bg-white/20 items-center justify-center">
          <Text className="text-6xl">{getEmoji()}</Text>
        </View>
      </View>

      {/* Mood Message */}
      <View className="mt-4">
        <Text className="text-textLight text-base font-medium text-center">
          {getMessage()}
        </Text>
      </View>

      {/* Streak indicator below avatar */}
      {streak > 0 && (
        <View className="mt-2 bg-streak/20 px-4 py-1 rounded-full">
          <Text className="text-streak font-bold text-sm">
            {streak} day streak! 🔥
          </Text>
        </View>
      )}
    </View>
  );
};

export default Avatar;
