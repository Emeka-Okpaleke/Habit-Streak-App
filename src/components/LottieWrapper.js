/**
 * LottieWrapper - Wrapper for Lottie animations with fallback placeholder
 * Replace the placeholder with your actual Lottie JSON files
 */
import React, { useRef, useEffect, useState } from 'react';
import { View, Text, StyleSheet, Animated, Platform } from 'react-native';
import LottieView from 'lottie-react-native';

const LottieWrapper = ({
  source,
  style,
  autoPlay = true,
  loop = true,
  placeholder,
  placeholderEmoji = '✨',
  placeholderText = 'Animation',
}) => {
  const pulseAnim = useRef(new Animated.Value(1)).current;
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    // Pulsing animation for placeholder
    if (!source || hasError) {
      Animated.loop(
        Animated.sequence([
          Animated.timing(pulseAnim, {
            toValue: 1.1,
            duration: 1000,
            useNativeDriver: true,
          }),
          Animated.timing(pulseAnim, {
            toValue: 1,
            duration: 1000,
            useNativeDriver: true,
          }),
        ])
      ).start();
    }
  }, [source, hasError]);

  // Render placeholder for web or on error
  const renderPlaceholder = () => (
    <Animated.View 
      style={[
        styles.placeholder, 
        style, 
        { transform: [{ scale: pulseAnim }] }
      ]}
    >
      {placeholder || (
        <>
          <Text style={styles.placeholderEmoji}>{placeholderEmoji}</Text>
          <Text style={styles.placeholderText}>{placeholderText}</Text>
        </>
      )}
    </Animated.View>
  );

  // If error occurred, show placeholder
  if (hasError) {
    return renderPlaceholder();
  }

  // If source is provided, render actual Lottie with error handling
  if (source) {
    try {
      return (
        <LottieView
          source={source}
          autoPlay={autoPlay}
          loop={loop}
          style={style}
          onAnimationFailure={() => setHasError(true)}
        />
      );
    } catch (error) {
      console.log('Lottie error:', error);
      return renderPlaceholder();
    }
  }

  // Placeholder when no Lottie source
  return renderPlaceholder();
};

const styles = StyleSheet.create({
  placeholder: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  placeholderEmoji: {
    fontSize: 48,
    marginBottom: 8,
  },
  placeholderText: {
    fontSize: 12,
    color: '#888',
  },
});

export default LottieWrapper;
