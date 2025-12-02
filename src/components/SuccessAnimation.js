/**
 * SuccessAnimation - Lottie burst animation for check-in success
 * Replace LOTTIE_SOURCE with your actual Lottie JSON file
 */
import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Animated, Dimensions } from 'react-native';
import LottieView from 'lottie-react-native';

const { width, height } = Dimensions.get('window');

// TODO: Replace with your Lottie JSON file
import successAnimation from '../../assets/animations/success.json';
const LOTTIE_SOURCE = successAnimation; // Replace with: successAnimation

const SuccessAnimation = ({ show, onFinish }) => {
  const opacity = useRef(new Animated.Value(0)).current;
  const scale = useRef(new Animated.Value(0.5)).current;
  const lottieRef = useRef(null);

  useEffect(() => {
    if (show) {
      // Reset and play animation
      opacity.setValue(0);
      scale.setValue(0.5);

      Animated.parallel([
        Animated.timing(opacity, {
          toValue: 1,
          duration: 200,
          useNativeDriver: true,
        }),
        Animated.spring(scale, {
          toValue: 1,
          friction: 6,
          tension: 40,
          useNativeDriver: true,
        }),
      ]).start();

      // Play Lottie
      if (LOTTIE_SOURCE && lottieRef.current) {
        lottieRef.current.play();
      }

      // Auto hide after animation
      const timeout = setTimeout(() => {
        Animated.timing(opacity, {
          toValue: 0,
          duration: 300,
          useNativeDriver: true,
        }).start(() => {
          onFinish && onFinish();
        });
      }, 1500);

      return () => clearTimeout(timeout);
    }
  }, [show]);

  if (!show) return null;

  return (
    <View style={styles.overlay} pointerEvents="none">
      <Animated.View
        style={[
          styles.container,
          {
            opacity,
            transform: [{ scale }],
          },
        ]}
      >
        {LOTTIE_SOURCE ? (
          <LottieView
            ref={lottieRef}
            source={LOTTIE_SOURCE}
            autoPlay={false}
            loop={false}
            style={styles.lottie}
          />
        ) : (
          // Fallback animated success indicator
          <FallbackSuccess />
        )}
      </Animated.View>
    </View>
  );
};

// Fallback animated success when no Lottie
const FallbackSuccess = () => {
  const ring1 = useRef(new Animated.Value(0)).current;
  const ring2 = useRef(new Animated.Value(0)).current;
  const ring3 = useRef(new Animated.Value(0)).current;
  const checkScale = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Ripple effect
    Animated.stagger(150, [
      Animated.timing(ring1, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.timing(ring2, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.timing(ring3, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
    ]).start();

    // Check mark bounce
    Animated.spring(checkScale, {
      toValue: 1,
      friction: 5,
      tension: 80,
      delay: 200,
      useNativeDriver: true,
    }).start();
  }, []);

  const createRingStyle = (anim) => ({
    position: 'absolute',
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 3,
    borderColor: '#4CAF50',
    opacity: anim.interpolate({
      inputRange: [0, 1],
      outputRange: [1, 0],
    }),
    transform: [
      {
        scale: anim.interpolate({
          inputRange: [0, 1],
          outputRange: [1, 2.5],
        }),
      },
    ],
  });

  return (
    <View style={styles.fallbackContainer}>
      <Animated.View style={createRingStyle(ring1)} />
      <Animated.View style={createRingStyle(ring2)} />
      <Animated.View style={createRingStyle(ring3)} />
      <Animated.View
        style={[
          styles.checkCircle,
          { transform: [{ scale: checkScale }] },
        ]}
      >
        <Animated.Text style={styles.checkMark}>✓</Animated.Text>
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(0,0,0,0.3)',
    zIndex: 1000,
  },
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  lottie: {
    width: 200,
    height: 200,
  },
  fallbackContainer: {
    width: 200,
    height: 200,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#4CAF50',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#4CAF50',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 16,
    elevation: 10,
  },
  checkMark: {
    fontSize: 48,
    color: '#FFF',
    fontWeight: '700',
  },
});

export default SuccessAnimation;
