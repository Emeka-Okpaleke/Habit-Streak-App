/**
 * HabitSelectionScreen - Carousel-style habit picker with haptic feedback
 */
import React, { useState, useRef, useEffect } from 'react';
import { 
  View, 
  Text, 
  FlatList, 
  Pressable, 
  Animated, 
  Platform,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as Haptics from 'expo-haptics';
import { useSoundContext } from '../context/SoundContext';
import { 
  habitSelectionStyles as styles,
  CARD_WIDTH,
  CARD_HEIGHT,
  CARD_MARGIN,
  SNAP_INTERVAL,
  SIDE_PADDING,
} from '../styles';
import habits from '../data/habits';

// Inspirational quotes based on habit
const getInspirationQuote = (habitId) => {
  const quotes = {
    'exercise': "Your body can do it. It's your mind you need to convince! 💪",
    'read': "A reader lives a thousand lives before they die. 📖",
    'meditate': "Peace comes from within. Find your calm. 🧘",
    'water': "Water is life's matter and matrix. Stay hydrated! 💧",
    'sleep': "Sleep is the best meditation. Rest well, live well. 🌙",
    'journal': "Write your story, one day at a time. ✍️",
    'walk': "Every step is a step toward a healthier you. 🚶",
    'stretch': "Flexibility in body creates flexibility in mind. 🤸",
  };
  return quotes[habitId] || "Every day is a new opportunity to grow! 🌱";
};

const HabitSelectionScreen = ({ navigation, onSelectHabits, selectedHabits: existingHabits = [], onResetData }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedHabits, setSelectedHabits] = useState(existingHabits);
  const scrollX = useRef(new Animated.Value(0)).current;
  const flatListRef = useRef(null);
  const buttonAnim = useRef(new Animated.Value(0)).current;
  const lastHapticIndex = useRef(0);
  
  // Sound context
  const { playClick, playSelect, playSuccess } = useSoundContext();

  // Animate button when habits are selected
  useEffect(() => {
    Animated.spring(buttonAnim, {
      toValue: selectedHabits.length > 0 ? 1 : 0,
      friction: 8,
      tension: 40,
      useNativeDriver: true,
    }).start();
  }, [selectedHabits]);

  // Check if a habit is selected
  const isHabitSelected = (habitId) => {
    return selectedHabits.some(h => h.id === habitId);
  };

  // Toggle habit selection
  const toggleHabitSelection = (habit) => {
    playClick(); // Play click sound
    setSelectedHabits(prev => {
      if (prev.some(h => h.id === habit.id)) {
        // Remove if already selected
        return prev.filter(h => h.id !== habit.id);
      } else {
        // Add to selected
        return [...prev, habit];
      }
    });
  };

  // Handle scroll end to update active index
  const handleScrollEnd = (event) => {
    const offsetX = event.nativeEvent.contentOffset.x;
    const index = Math.round(offsetX / SNAP_INTERVAL);
    if (index !== activeIndex && index >= 0 && index < habits.length) {
      setActiveIndex(index);
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    }
  };

  // Haptic feedback while scrolling
  const handleScroll = Animated.event(
    [{ nativeEvent: { contentOffset: { x: scrollX } } }],
    { 
      useNativeDriver: true,
      listener: (event) => {
        const offsetX = event.nativeEvent.contentOffset.x;
        const index = Math.round(offsetX / SNAP_INTERVAL);
        if (index !== lastHapticIndex.current && index >= 0 && index < habits.length) {
          lastHapticIndex.current = index;
          Haptics.selectionAsync();
        }
      }
    }
  );

  // Handle card tap - toggle selection
  const handleCardPress = (habit, index) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    toggleHabitSelection(habit);
    setActiveIndex(index);
    // Scroll to the tapped card
    flatListRef.current?.scrollToOffset({
      offset: index * SNAP_INTERVAL,
      animated: true,
    });
  };

  // Handle continue button
  const handleContinue = () => {
    if (selectedHabits.length > 0) {
      playSuccess(); // Play success sound
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      onSelectHabits(selectedHabits);
      navigation.navigate('Home');
    }
  };

  // Handle reset all data
  const handleReset = () => {
    Alert.alert(
      'Start Fresh?',
      'This will clear all your data including streaks and points. Use this if habits show "Completed" incorrectly.',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Clear All', 
          style: 'destructive', 
          onPress: () => {
            if (onResetData) {
              onResetData();
              setSelectedHabits([]);
              Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
            }
          }
        },
      ]
    );
  };

  // Render each habit card
  const renderCard = ({ item, index }) => {
    const inputRange = [
      (index - 1) * SNAP_INTERVAL,
      index * SNAP_INTERVAL,
      (index + 1) * SNAP_INTERVAL,
    ];

    const scale = scrollX.interpolate({
      inputRange,
      outputRange: [0.8, 1, 0.8],
      extrapolate: 'clamp',
    });

    const opacity = scrollX.interpolate({
      inputRange,
      outputRange: [0.5, 1, 0.5],
      extrapolate: 'clamp',
    });

    const translateY = scrollX.interpolate({
      inputRange,
      outputRange: [20, 0, 20],
      extrapolate: 'clamp',
    });

    const isSelected = isHabitSelected(item.id);
    const isCentered = activeIndex === index;

    return (
      <CarouselCard
        habit={item}
        index={index}
        scale={scale}
        opacity={opacity}
        translateY={translateY}
        isSelected={isSelected}
        isCentered={isCentered}
        onPress={() => handleCardPress(item, index)}
      />
    );
  };

  // Button animation values
  const buttonTranslateY = buttonAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [100, 0],
  });

  const buttonOpacity = buttonAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 1],
  });

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <View style={styles.logoContainer}>
            <Text style={styles.logoEmoji}>🔥</Text>
          </View>
          <Pressable onPress={() => { playClick(); handleReset(); }} style={styles.resetButton}>
            <Text style={styles.resetButtonText}>🔄</Text>
          </Pressable>
        </View>
        <Text style={styles.title}>Habit Streak</Text>
        <Text style={styles.subtitle}>Tap to select habits you want to track</Text>
        {selectedHabits.length > 0 && (
          <View style={styles.selectedCount}>
            <Text style={styles.selectedCountText}>{selectedHabits.length} selected</Text>
          </View>
        )}
      </View>

      {/* Preview Stats - Above Carousel */}
      <View style={styles.statsContainer}>
        <View style={styles.statItem}>
          <Text style={styles.statValue}>+10</Text>
          <Text style={styles.statLabel}>Points/Habit</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.statItem}>
          <Text style={styles.statValue}>🔥</Text>
          <Text style={styles.statLabel}>Build Streaks</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.statItem}>
          <Text style={styles.statValue}>📊</Text>
          <Text style={styles.statLabel}>Track All</Text>
        </View>
      </View>

      {/* Carousel with Arrow Indicators */}
      <View style={styles.carouselWrapper}>
        {/* Left Arrow */}
        <Pressable 
          onPress={() => {
            if (activeIndex > 0) {
              playClick();
              const newIndex = activeIndex - 1;
              flatListRef.current?.scrollToOffset({
                offset: newIndex * SNAP_INTERVAL,
                animated: true,
              });
              setActiveIndex(newIndex);
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
            }
          }}
          style={[
            styles.arrowContainer, 
            styles.arrowLeft,
            { opacity: activeIndex > 0 ? 1 : 0.3 }
          ]}
        >
          <Text style={styles.arrowText}>‹</Text>
        </Pressable>

        {/* Carousel */}
        <View style={styles.carouselContainer}>
          <Animated.FlatList
            ref={flatListRef}
            data={habits}
            renderItem={renderCard}
            keyExtractor={(item) => item.id}
            horizontal
            showsHorizontalScrollIndicator={false}
            snapToInterval={SNAP_INTERVAL}
            snapToAlignment="start"
            decelerationRate="fast"
            contentContainerStyle={styles.carouselContent}
            onScroll={handleScroll}
            onMomentumScrollEnd={handleScrollEnd}
            scrollEventThrottle={16}
            getItemLayout={(data, index) => ({
              length: SNAP_INTERVAL,
              offset: SNAP_INTERVAL * index,
              index,
            })}
          />
        </View>

        {/* Right Arrow */}
        <Pressable 
          onPress={() => {
            if (activeIndex < habits.length - 1) {
              playClick();
              const newIndex = activeIndex + 1;
              flatListRef.current?.scrollToOffset({
                offset: newIndex * SNAP_INTERVAL,
                animated: true,
              });
              setActiveIndex(newIndex);
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
            }
          }}
          style={[
            styles.arrowContainer, 
            styles.arrowRight,
            { opacity: activeIndex < habits.length - 1 ? 1 : 0.3 }
          ]}
        >
          <Text style={styles.arrowText}>›</Text>
        </Pressable>
      </View>

      {/* Pagination Dots - show checkmark if selected */}
      <View style={styles.pagination}>
        {habits.map((habit, index) => {
          const inputRange = [
            (index - 1) * SNAP_INTERVAL,
            index * SNAP_INTERVAL,
            (index + 1) * SNAP_INTERVAL,
          ];

          const dotScale = scrollX.interpolate({
            inputRange,
            outputRange: [1, 1.4, 1],
            extrapolate: 'clamp',
          });

          const isSelected = isHabitSelected(habit.id);

          return (
            <Animated.View
              key={index}
              style={[
                styles.dot,
                isSelected && styles.dotSelected,
                {
                  transform: [{ scale: dotScale }],
                  backgroundColor: isSelected ? '#10B981' : (activeIndex === index ? '#6C63FF' : '#CBD5E0'),
                },
              ]}
            >
              {isSelected && <Text style={styles.dotCheck}>✓</Text>}
            </Animated.View>
          );
        })}
      </View>

      {/* Inspirational Quote */}
      <View style={styles.quoteContainer}>
        <Text style={styles.quoteIcon}>✨</Text>
        <Text style={styles.quoteText}>
          {habits[activeIndex] 
            ? getInspirationQuote(habits[activeIndex].id)
            : "Small steps every day lead to big changes"
          }
        </Text>
      </View>

      {/* Continue Button */}
      <Animated.View
        style={[
          styles.buttonContainer,
          {
            transform: [{ translateY: buttonTranslateY }],
            opacity: buttonOpacity,
          },
        ]}
      >
        <Pressable
          onPress={handleContinue}
          style={({ pressed }) => [
            styles.continueButton,
            pressed && styles.continueButtonPressed,
          ]}
        >
          <Text style={styles.continueButtonText}>
            {selectedHabits.length === 1 
              ? `Start with ${selectedHabits[0].name}`
              : `Start tracking ${selectedHabits.length} habits`
            }
          </Text>
          <Text style={styles.continueButtonIcon}>→</Text>
        </Pressable>
      </Animated.View>
    </SafeAreaView>
  );
};

// Carousel Card Component with animations
const CarouselCard = ({ habit, index, scale, opacity, translateY, isSelected, isCentered, onPress }) => {
  const pressAnim = useRef(new Animated.Value(1)).current;
  const bounceAnim = useRef(new Animated.Value(0)).current;

  // Bounce animation for emoji when selected
  useEffect(() => {
    if (isSelected) {
      Animated.sequence([
        Animated.timing(bounceAnim, {
          toValue: -10,
          duration: 150,
          useNativeDriver: true,
        }),
        Animated.spring(bounceAnim, {
          toValue: 0,
          friction: 3,
          tension: 100,
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [isSelected]);

  const handlePressIn = () => {
    Animated.timing(pressAnim, {
      toValue: 0.95,
      duration: 100,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(pressAnim, {
      toValue: 1,
      friction: 4,
      tension: 100,
      useNativeDriver: true,
    }).start();
  };

  return (
    <Animated.View
      style={[
        styles.cardWrapper,
        {
          transform: [
            { scale: Animated.multiply(scale, pressAnim) },
            { translateY },
          ],
          opacity,
        },
      ]}
    >
      <Pressable
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        style={[
          styles.card,
          isSelected && styles.cardSelected,
        ]}
      >
        {/* Glow effect for selected card */}
        {isSelected && <View style={styles.cardGlow} />}

        {/* Habit Icon with bounce */}
        <Animated.View
          style={[
            styles.iconContainer,
            isSelected && styles.iconContainerSelected,
            { transform: [{ translateY: bounceAnim }] },
          ]}
        >
          <Text style={styles.habitIcon}>{habit.icon}</Text>
        </Animated.View>

        {/* Habit Info */}
        <Text style={[styles.habitName, isSelected && styles.habitNameSelected]}>
          {habit.name}
        </Text>
        <Text style={styles.habitDescription}>{habit.description}</Text>

        {/* Selection indicator */}
        {isSelected && (
          <View style={styles.selectedBadge}>
            <Text style={styles.selectedBadgeText}>✓ Selected</Text>
          </View>
        )}

        {/* Card decoration */}
        <View style={styles.cardDecoration}>
          <View style={[styles.decorDot, { backgroundColor: habit.color || '#6C63FF' }]} />
          <View style={[styles.decorLine, { backgroundColor: habit.color || '#6C63FF' }]} />
          <View style={[styles.decorDot, { backgroundColor: habit.color || '#6C63FF' }]} />
        </View>
      </Pressable>
    </Animated.View>
  );
};

export default HabitSelectionScreen;
