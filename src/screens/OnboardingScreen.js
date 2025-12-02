/**
 * OnboardingScreen - Sliding transitions with soft fade-ins
 */
import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  Dimensions,
  Animated,
  Pressable,
  FlatList,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import LottieWrapper from '../components/LottieWrapper';
import { useSoundContext } from '../context/SoundContext';
import { onboardingStyles as styles } from '../styles';

const { width, height } = Dimensions.get('window');

// TODO: Replace with your Lottie JSON files
import onboarding1 from '../../assets/animations/Freelancer working.json';
import onboarding2 from '../../assets/animations/Books.json';
import onboarding3 from '../../assets/animations/work.json';

const slides = [
  {
    id: '1',
    title: 'Track Your Habits',
    description: 'Build positive habits and track your daily progress with ease',
    emoji: '📊',
    lottieSource: onboarding1, // Replace with: onboarding1
    color: '#6C63FF',
  },
  {
    id: '2',
    title: 'Build Streaks',
    description: 'Stay motivated with streaks and watch your progress grow',
    emoji: '🔥',
    lottieSource: onboarding2, // Replace with: onboarding2
    color: '#FF6B35',
  },
  {
    id: '3',
    title: 'Earn Rewards',
    description: 'Collect points, unlock ranks, and celebrate your achievements',
    emoji: '🏆',
    lottieSource: onboarding3, // Replace with: onboarding3
    color: '#4CAF50',
  },
];

const OnboardingScreen = ({ onComplete }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const flatListRef = useRef(null);
  const scrollX = useRef(new Animated.Value(0)).current;
  
  // Sound context
  const { playClick, playSuccess, playAmbient } = useSoundContext();
  
  // Start ambient on mount
  React.useEffect(() => {
    playAmbient();
  }, []);

  const handleNext = () => {
    playClick(); // Play click sound
    if (currentIndex < slides.length - 1) {
      flatListRef.current?.scrollToIndex({ index: currentIndex + 1 });
      setCurrentIndex(currentIndex + 1);
    } else {
      playSuccess(); // Play success on complete
      onComplete && onComplete();
    }
  };

  const handleSkip = () => {
    playClick(); // Play click sound
    onComplete && onComplete();
  };

  const renderSlide = ({ item, index }) => {
    const inputRange = [
      (index - 1) * width,
      index * width,
      (index + 1) * width,
    ];

    const scale = scrollX.interpolate({
      inputRange,
      outputRange: [0.8, 1, 0.8],
      extrapolate: 'clamp',
    });

    const opacity = scrollX.interpolate({
      inputRange,
      outputRange: [0.4, 1, 0.4],
      extrapolate: 'clamp',
    });

    const translateY = scrollX.interpolate({
      inputRange,
      outputRange: [50, 0, 50],
      extrapolate: 'clamp',
    });

    return (
      <View style={[styles.slide, { width }]}>
        <Animated.View
          style={[
            styles.illustrationContainer,
            {
              transform: [{ scale }, { translateY }],
              opacity,
            },
          ]}
        >
          <View style={[styles.illustrationBg, { backgroundColor: item.color + '20' }]}>
            <LottieWrapper
              source={item.lottieSource}
              style={styles.lottie}
              placeholderEmoji={item.emoji}
              placeholderText="Lottie Here"
              autoPlay
              loop
            />
          </View>
        </Animated.View>

        <Animated.View style={[styles.textContainer, { opacity }]}>
          <Text style={styles.title}>{item.title}</Text>
          <Text style={styles.description}>{item.description}</Text>
        </Animated.View>
      </View>
    );
  };

  const renderDots = () => {
    return (
      <View style={styles.dotsContainer}>
        {slides.map((_, index) => {
          const isActive = index === currentIndex;
          return (
            <View
              key={index}
              style={[
                styles.dot,
                {
                  width: isActive ? 24 : 8,
                  opacity: isActive ? 1 : 0.4,
                  backgroundColor: slides[currentIndex].color,
                },
              ]}
            />
          );
        })}
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Skip Button */}
      <View style={styles.header}>
        <Pressable onPress={handleSkip} style={styles.skipButton}>
          <Text style={styles.skipText}>Skip</Text>
        </Pressable>
      </View>

      {/* Slides */}
      <Animated.FlatList
        ref={flatListRef}
        data={slides}
        renderItem={renderSlide}
        keyExtractor={(item) => item.id}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        bounces={false}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { x: scrollX } } }],
          { useNativeDriver: true }
        )}
        onMomentumScrollEnd={(e) => {
          const index = Math.round(e.nativeEvent.contentOffset.x / width);
          setCurrentIndex(index);
        }}
        scrollEventThrottle={16}
      />

      {/* Dots & Button */}
      <View style={styles.footer}>
        {renderDots()}

        <Pressable
          onPress={handleNext}
          style={({ pressed }) => [
            styles.nextButton,
            { backgroundColor: slides[currentIndex].color },
            pressed && styles.nextButtonPressed,
          ]}
        >
          <Text style={styles.nextButtonText}>
            {currentIndex === slides.length - 1 ? 'Get Started' : 'Next'}
          </Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
};

export default OnboardingScreen;
