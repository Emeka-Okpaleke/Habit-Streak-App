/**
 * AppNavigator - Main navigation stack with Splash & Onboarding
 */
import React, { useState, useEffect } from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { NavigationContainer } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import HabitSelectionScreen from '../screens/HabitSelectionScreen';
import HomeScreen from '../screens/HomeScreen';
import HistoryScreen from '../screens/HistoryScreen';
import ProfileScreen from '../screens/ProfileScreen';
import SplashScreen from '../screens/SplashScreen';
import OnboardingScreen from '../screens/OnboardingScreen';
import { useHabit } from '../hooks/useHabit';
import { View, Text, ActivityIndicator } from 'react-native';

const Stack = createStackNavigator();
const ONBOARDING_KEY = '@habit_streak_onboarded';

const AppNavigator = () => {
  const [showSplash, setShowSplash] = useState(true);
  const [hasOnboarded, setHasOnboarded] = useState(null);
  
  const {
    // Multi-habit state
    selectedHabits,
    habitProgress,
    totalPoints,
    brokenStreakHabits,
    
    // Legacy single-habit
    selectedHabit,
    points,
    streak,
    history,
    isCompletedToday,
    
    // Loading & UI
    isLoading,
    showConfetti,
    streakJustBroke,
    
    // Multi-habit actions
    selectHabits,
    checkInHabit,
    isHabitCompletedToday,
    getHabitProgress,
    getTotalStreak,
    getHighestStreak,
    getCompletedTodayCount,
    
    // Common actions
    resetData,
    acknowledgeStreakBroke,
  } = useHabit();

  // Check onboarding status
  useEffect(() => {
    const checkOnboarding = async () => {
      try {
        console.log('🔍 Checking onboarding status...');
        const value = await AsyncStorage.getItem(ONBOARDING_KEY);
        console.log('📋 Onboarding value:', value);
        setHasOnboarded(value === 'true');
      } catch (e) {
        console.log('❌ Error checking onboarding:', e);
        setHasOnboarded(false);
      }
    };
    checkOnboarding();
  }, []);

  // Handle splash finish
  const handleSplashFinish = () => {
    setShowSplash(false);
  };

  // Handle onboarding complete
  const handleOnboardingComplete = async () => {
    try {
      await AsyncStorage.setItem(ONBOARDING_KEY, 'true');
      setHasOnboarded(true);
    } catch (e) {
      console.error('Error saving onboarding status:', e);
    }
  };

  // Reset all data including onboarding
  const handleFullReset = async () => {
    await resetData();
    await AsyncStorage.removeItem(ONBOARDING_KEY);
    setHasOnboarded(false);
  };

  // Show splash screen
  if (showSplash) {
    return <SplashScreen onFinish={handleSplashFinish} />;
  }

  // Show loading while checking onboarding status
  if (hasOnboarded === null || isLoading) {
    console.log('⏳ Loading state - hasOnboarded:', hasOnboarded, 'isLoading:', isLoading);
    return (
      <View style={{ flex: 1, backgroundColor: '#F0F4FF', alignItems: 'center', justifyContent: 'center' }}>
        <ActivityIndicator size="large" color="#6C63FF" />
        <Text style={{ color: '#636E72', marginTop: 16 }}>Loading...</Text>
        <Text style={{ color: '#999', marginTop: 8, fontSize: 12 }}>
          {hasOnboarded === null ? 'Checking status...' : 'Loading data...'}
        </Text>
      </View>
    );
  }

  // Show onboarding for first-time users
  if (!hasOnboarded) {
    console.log('🎯 Showing OnboardingScreen');
    try {
      return <OnboardingScreen onComplete={handleOnboardingComplete} />;
    } catch (error) {
      console.error('❌ OnboardingScreen error:', error);
      // Skip to main app on error
      handleOnboardingComplete();
      return null;
    }
  }

  // Determine initial route based on whether habits are selected
  const initialRoute = selectedHabits.length > 0 ? 'Home' : 'HabitSelection';
  console.log('🚀 Rendering NavigationContainer, initialRoute:', initialRoute);

  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName={initialRoute}
        screenOptions={{
          headerShown: false,
          cardStyle: { backgroundColor: '#F0F4FF' },
          gestureEnabled: true,
        }}
      >
        <Stack.Screen name="HabitSelection">
          {(props) => (
            <HabitSelectionScreen
              {...props}
              onSelectHabits={selectHabits}
              selectedHabits={selectedHabits}
              onResetData={handleFullReset}
            />
          )}
        </Stack.Screen>

        <Stack.Screen name="Home">
          {(props) => (
            <HomeScreen
              {...props}
              selectedHabits={selectedHabits}
              habitProgress={habitProgress}
              totalPoints={totalPoints}
              showConfetti={showConfetti}
              streakJustBroke={streakJustBroke}
              brokenStreakHabits={brokenStreakHabits}
              onCheckInHabit={checkInHabit}
              isHabitCompletedToday={isHabitCompletedToday}
              getHabitProgress={getHabitProgress}
              getTotalStreak={getTotalStreak}
              getHighestStreak={getHighestStreak}
              getCompletedTodayCount={getCompletedTodayCount}
              onResetData={resetData}
              acknowledgeStreakBroke={acknowledgeStreakBroke}
            />
          )}
        </Stack.Screen>

        <Stack.Screen name="History">
          {(props) => (
            <HistoryScreen
              {...props}
              selectedHabits={selectedHabits}
              habitProgress={habitProgress}
              totalPoints={totalPoints}
              getTotalStreak={getTotalStreak}
            />
          )}
        </Stack.Screen>

        <Stack.Screen name="Profile">
          {(props) => (
            <ProfileScreen
              {...props}
              totalPoints={totalPoints}
              selectedHabits={selectedHabits}
              habitProgress={habitProgress}
              getTotalStreak={getTotalStreak}
              getHighestStreak={getHighestStreak}
            />
          )}
        </Stack.Screen>
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;
