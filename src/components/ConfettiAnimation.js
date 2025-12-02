/**
 * ConfettiAnimation component - celebration effect on check-in
 */
import React, { useRef, useEffect } from 'react';
import { View, Dimensions } from 'react-native';
import ConfettiCannon from 'react-native-confetti-cannon';

const { width, height } = Dimensions.get('window');

const ConfettiAnimation = ({ show = false, onComplete }) => {
  const confettiRef = useRef(null);

  useEffect(() => {
    if (show && confettiRef.current) {
      confettiRef.current.start();
    }
  }, [show]);

  if (!show) return null;

  return (
    <View 
      className="absolute inset-0 z-50"
      pointerEvents="none"
    >
      <ConfettiCannon
        ref={confettiRef}
        count={100}
        origin={{ x: width / 2, y: 0 }}
        autoStart={true}
        fadeOut={true}
        fallSpeed={2500}
        explosionSpeed={350}
        colors={[
          '#6C63FF', // primary
          '#FF6584', // secondary
          '#4CAF50', // success
          '#FFC107', // warning
          '#FF9F43', // streak
          '#00D9FF', // cyan
          '#FF6B6B', // coral
        ]}
        onAnimationEnd={onComplete}
      />
    </View>
  );
};

export default ConfettiAnimation;
