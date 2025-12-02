/**
 * PointsBadge component - displays total points with coin icon
 */
import React from 'react';
import { View, Text } from 'react-native';

const PointsBadge = ({ points = 0 }) => {
  return (
    <View className="flex-row items-center justify-center px-6 py-3 rounded-2xl bg-warning/15">
      <Text className="text-3xl mr-2">🪙</Text>

      <View className="items-center">
        <Text className="text-4xl font-bold text-warning">
          {points}
        </Text>
        <Text className="text-textLight text-sm font-medium">
          points
        </Text>
      </View>
    </View>
  );
};

export default PointsBadge;
