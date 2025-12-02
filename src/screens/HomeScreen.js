/**
 * HomeScreen - Main screen with check-in, streak, points, and avatar
 */
import React, { useState, useEffect } from 'react';
import { View, Text, Pressable, ScrollView, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ConfettiAnimation, SuccessAnimation } from '../components';
import { useSoundContext } from '../context/SoundContext';
import { homeStyles as styles } from '../styles';
import * as Haptics from 'expo-haptics';

// Calculate rank based on points
const getRank = (points) => {
  if (points >= 1000) return { name: 'Legend', emoji: '👑', color: '#FFD700', next: null };
  if (points >= 500) return { name: 'Master', emoji: '🏆', color: '#9B59B6', next: 1000 };
  if (points >= 200) return { name: 'Expert', emoji: '⭐', color: '#3498DB', next: 500 };
  if (points >= 100) return { name: 'Rising Star', emoji: '🌟', color: '#2ECC71', next: 200 };
  if (points >= 50) return { name: 'Achiever', emoji: '🎯', color: '#E67E22', next: 100 };
  return { name: 'Beginner', emoji: '🌱', color: '#95A5A6', next: 50 };
};

const HomeScreen = ({
  navigation,
  selectedHabits = [],
  habitProgress = {},
  totalPoints = 0,
  showConfetti,
  streakJustBroke,
  brokenStreakHabits = [],
  onCheckInHabit,
  isHabitCompletedToday,
  getHabitProgress,
  getTotalStreak,
  getHighestStreak,
  getCompletedTodayCount,
  onResetData,
  acknowledgeStreakBroke,
}) => {
  const [showSuccess, setShowSuccess] = useState(false);
  const [currentHabitIndex, setCurrentHabitIndex] = useState(0);
  
  // Sound context
  const { playClick, playSuccess, playAmbient, stopAmbient, isAmbientPlaying, isMuted, toggleMute } = useSoundContext();
  
  // Start ambient music when screen mounts
  useEffect(() => {
    playAmbient();
    return () => stopAmbient();
  }, []);
  
  // Current habit being viewed
  const currentHabit = selectedHabits[currentHabitIndex] || null;
  const currentProgress = currentHabit ? getHabitProgress(currentHabit.id) : { streak: 0, history: [] };
  const isCurrentCompleted = currentHabit ? isHabitCompletedToday(currentHabit.id) : false;
  
  const rank = getRank(totalPoints);
  const progressToNext = rank.next ? (totalPoints / rank.next) * 100 : 100;

  const handleCheckIn = () => {
    if (currentHabit && !isCurrentCompleted) {
      playSuccess(); // Play success sound
      const success = onCheckInHabit(currentHabit.id);
      if (success) {
        setShowSuccess(true);
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      }
    }
  };

  const handleChangeHabits = () => {
    navigation.navigate('HabitSelection');
  };

  const handleResetData = () => {
    Alert.alert(
      'Reset All Data?',
      'This will clear all your progress, streaks, and points. This cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Reset', 
          style: 'destructive', 
          onPress: () => {
            onResetData();
            navigation.replace('HabitSelection');
          }
        },
      ]
    );
  };

  // Switch to next habit
  const nextHabit = () => {
    if (currentHabitIndex < selectedHabits.length - 1) {
      setCurrentHabitIndex(currentHabitIndex + 1);
      Haptics.selectionAsync();
    }
  };

  // Switch to previous habit
  const prevHabit = () => {
    if (currentHabitIndex > 0) {
      setCurrentHabitIndex(currentHabitIndex - 1);
      Haptics.selectionAsync();
    }
  };

  React.useEffect(() => {
    if (streakJustBroke && brokenStreakHabits.length > 0) {
      Alert.alert(
        '💔 Streak Lost',
        "Don't give up! Every champion was once a beginner who refused to quit.",
        [{ text: "Let's go!", onPress: acknowledgeStreakBroke }]
      );
    }
  }, [streakJustBroke, brokenStreakHabits, acknowledgeStreakBroke]);

  const getMotivation = () => {
    if (isCurrentCompleted) return "Amazing work today! 🎉";
    if (currentProgress.streak >= 7) return "You're on fire! Keep it up! �";
    if (currentProgress.streak >= 3) return "Great momentum! �";
    if (currentProgress.streak > 0) return "Keep the streak alive!";
    return "Start your journey today!";
  };

  return (
    <SafeAreaView style={styles.container}>
      <ConfettiAnimation show={showConfetti} />
      <SuccessAnimation show={showSuccess} onFinish={() => setShowSuccess(false)} />
      
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
        {/* Header */}
        <View style={styles.header}>
          <Pressable 
            onPress={() => { playClick(); handleChangeHabits(); }}
            style={styles.backButton}
          >
            <Text style={styles.backIcon}>←</Text>
          </Pressable>
          <Pressable 
            onLongPress={handleResetData}
            style={styles.habitPill}
          >
            <Text style={styles.habitIcon}>{currentHabit?.icon}</Text>
            <Text style={styles.habitName} numberOfLines={1}>{currentHabit?.name}</Text>
            {selectedHabits.length > 1 && (
              <Text style={styles.habitCount}> ({currentHabitIndex + 1}/{selectedHabits.length})</Text>
            )}
          </Pressable>
          <View style={styles.headerRight}>
            <Pressable onPress={() => { playClick(); toggleMute(); }} style={styles.headerButton}>
              <Text style={styles.headerButtonIcon}>{isMuted ? '🔇' : '🔊'}</Text>
            </Pressable>
            <Pressable onPress={() => { playClick(); navigation.navigate('Profile'); }} style={styles.headerButton}>
              <Text style={styles.headerButtonIcon}>👤</Text>
            </Pressable>
            <Pressable onPress={() => { playClick(); navigation.navigate('History'); }} style={styles.headerButton}>
              <Text style={styles.headerButtonIcon}>📊</Text>
            </Pressable>
          </View>
        </View>

        {/* Habit Switcher - only if multiple habits */}
        {selectedHabits.length > 1 && (
          <View style={styles.habitSwitcher}>
            <Pressable 
              onPress={() => { playClick(); prevHabit(); }} 
              style={[styles.switchButton, currentHabitIndex === 0 && styles.switchButtonDisabled]}
            >
              <Text style={styles.switchButtonText}>‹</Text>
            </Pressable>
            <View style={styles.habitDots}>
              {selectedHabits.map((habit, index) => (
                <Pressable 
                  key={habit.id} 
                  onPress={() => { playClick(); setCurrentHabitIndex(index); Haptics.selectionAsync(); }}
                  style={[
                    styles.habitDot,
                    index === currentHabitIndex && styles.habitDotActive,
                    isHabitCompletedToday(habit.id) && styles.habitDotCompleted,
                  ]}
                >
                  <Text style={styles.habitDotIcon}>{habit.icon}</Text>
                </Pressable>
              ))}
            </View>
            <Pressable 
              onPress={() => { playClick(); nextHabit(); }} 
              style={[styles.switchButton, currentHabitIndex === selectedHabits.length - 1 && styles.switchButtonDisabled]}
            >
              <Text style={styles.switchButtonText}>›</Text>
            </Pressable>
          </View>
        )}

        {/* Avatar & Status */}
        <View style={styles.avatarSection}>
          <View style={[styles.avatarRing, isCurrentCompleted && styles.avatarRingCompleted]}>
            <View style={styles.avatarInner}>
              <Text style={styles.avatarEmoji}>
                {isCurrentCompleted ? '🥳' : streakJustBroke ? '😢' : currentProgress.streak > 0 ? '😊' : '🙂'}
              </Text>
            </View>
          </View>
          <Text style={styles.motivationText}>{getMotivation()}</Text>
        </View>

        {/* Rank Card */}
        <View style={styles.rankCard}>
          <View style={styles.rankHeader}>
            <Text style={styles.rankEmoji}>{rank.emoji}</Text>
            <View style={styles.rankInfo}>
              <Text style={styles.rankLabel}>Current Rank</Text>
              <Text style={[styles.rankName, { color: rank.color }]}>{rank.name}</Text>
            </View>
            <View style={styles.pointsBadge}>
              <Text style={styles.pointsValue}>{totalPoints}</Text>
              <Text style={styles.pointsLabel}>pts</Text>
            </View>
          </View>
          {rank.next && (
            <View style={styles.progressSection}>
              <View style={styles.progressBar}>
                <View style={[styles.progressFill, { width: `${Math.min(progressToNext, 100)}%` }]} />
              </View>
              <Text style={styles.progressText}>{rank.next - totalPoints} pts to next rank</Text>
            </View>
          )}
        </View>

        {/* Stats Grid */}
        <View style={styles.statsGrid}>
          <View style={styles.statCard}>
            <View style={[styles.statIconBg, { backgroundColor: '#FFF3E0' }]}>
              <Text style={styles.statIcon}>🔥</Text>
            </View>
            <Text style={styles.statValue}>{currentProgress.streak}</Text>
            <Text style={styles.statLabel}>Day Streak</Text>
          </View>
          <View style={styles.statCard}>
            <View style={[styles.statIconBg, { backgroundColor: '#E8F5E9' }]}>
              <Text style={styles.statIcon}>✅</Text>
            </View>
            <Text style={styles.statValue}>{Math.floor(totalPoints / 10)}</Text>
            <Text style={styles.statLabel}>Check-ins</Text>
          </View>
        </View>

        {/* Streak Milestones */}
        {currentProgress.streak > 0 && (
          <View style={styles.milestonesCard}>
            <Text style={styles.milestonesTitle}>Streak Milestones</Text>
            <View style={styles.milestonesRow}>
              {[7, 14, 30, 60, 100].map((milestone) => (
                <View key={milestone} style={styles.milestone}>
                  <View style={[
                    styles.milestoneCircle,
                    currentProgress.streak >= milestone && styles.milestoneReached
                  ]}>
                    <Text style={[
                      styles.milestoneNumber,
                      currentProgress.streak >= milestone && styles.milestoneNumberReached
                    ]}>
                      {milestone}
                    </Text>
                  </View>
                  {currentProgress.streak >= milestone && <Text style={styles.milestoneCheck}>✓</Text>}
                </View>
              ))}
            </View>
          </View>
        )}

        {/* Check-in Button - Original Style */}
        <Pressable
          onPress={handleCheckIn}
          disabled={isCurrentCompleted}
          style={({ pressed }) => [
            styles.checkInButton,
            isCurrentCompleted && styles.checkInButtonCompleted,
            pressed && !isCurrentCompleted && styles.checkInButtonPressed,
          ]}
        >
          <Text style={styles.checkInEmoji}>{isCurrentCompleted ? '✓' : '👆'}</Text>
          <Text style={styles.checkInText}>
            {isCurrentCompleted ? 'Completed Today!' : 'Check In Now'}
          </Text>
          {!isCurrentCompleted && (
            <Text style={styles.checkInReward}>+10 pts • +1 streak</Text>
          )}
        </Pressable>

        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
};

export default HomeScreen;
