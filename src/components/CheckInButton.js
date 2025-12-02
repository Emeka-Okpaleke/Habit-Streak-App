/**
 * CheckInButton component - main action button for daily check-in
 */
import React from 'react';
import { Text, Pressable, View } from 'react-native';

const CheckInButton = ({ onPress, disabled = false, isCompleted = false }) => {
  const getButtonText = () => {
    if (isCompleted) return '✓ Done for Today!';
    return 'Check In!';
  };

  const getButtonStyle = () => {
    if (isCompleted) {
      return 'bg-success';
    }
    if (disabled) {
      return 'bg-textLight';
    }
    return 'bg-primary';
  };

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled || isCompleted}
      className="w-full"
    >
      {({ pressed }) => (
        <View
          className={`
            ${getButtonStyle()}
            py-5 px-8 rounded-2xl
            shadow-lg
            items-center justify-center
            ${pressed ? 'opacity-80' : 'opacity-100'}
          `}
        >
          <Text className="text-white text-xl font-bold">
            {getButtonText()}
          </Text>

          {!isCompleted && (
            <Text className="text-white/80 text-sm mt-1">
              +10 points • +1 streak
            </Text>
          )}
        </View>
      )}
    </Pressable>
  );
};

export default CheckInButton;
