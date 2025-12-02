/**
 * Habit Streak Game - Main App Entry
 * A gamified habit tracking mini-game built with Expo
 */
import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import AppNavigator from './src/navigation/AppNavigator';
import { SoundProvider } from './src/context/SoundContext';

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SoundProvider enableAmbient={true}>
        <StatusBar style="dark" />
        <AppNavigator />
      </SoundProvider>
    </GestureHandlerRootView>
  );
}
