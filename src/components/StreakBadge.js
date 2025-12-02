/**
 * StreakBadge component - displays current streak with fire icon
 */
import React from 'react';
import { View, Text } from 'react-native';

const StreakBadge = ({ streak = 0 }) => {
  const hasStreak = streak > 0;

  return (
    <View
      className={`
        flex-row items-center justify-center
        px-6 py-3 rounded-2xl
        ${hasStreak ? 'bg-streak/15' : 'bg-gray-100'}
      `}
    >
      <Text className="text-3xl mr-2">
        {hasStreak ? '🔥' : '💤'}
      </Text>

      <View className="items-center">
        <Text 
          className={`
            text-4xl font-bold
            ${hasStreak ? 'text-streak' : 'text-textLight'}
          `}
        >
          {streak}
        </Text>
        <Text className="text-textLight text-sm font-medium">
          {streak === 1 ? 'day' : 'days'}
        </Text>
      </View>
    </View>
  );
};

export default StreakBadge;
