/**
 * ProfileScreen - Profile tab with fade-in user stats
 */
import React, { useEffect, useRef } from 'react';
import { View, Text, ScrollView, Pressable, Animated } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AnimatedProgressBar, WeeklyActivityChart } from '../components/AnimatedChart';
import { useSoundContext } from '../context/SoundContext';
import { profileStyles as styles } from '../styles';

// Calculate rank based on points
const getRank = (points) => {
  if (points >= 1000) return { name: 'Legend', emoji: '👑', color: '#FFD700', level: 6 };
  if (points >= 500) return { name: 'Master', emoji: '🏆', color: '#9B59B6', level: 5 };
  if (points >= 200) return { name: 'Expert', emoji: '⭐', color: '#3498DB', level: 4 };
  if (points >= 100) return { name: 'Rising Star', emoji: '🌟', color: '#2ECC71', level: 3 };
  if (points >= 50) return { name: 'Achiever', emoji: '🎯', color: '#E67E22', level: 2 };
  return { name: 'Beginner', emoji: '🌱', color: '#95A5A6', level: 1 };
};

const ProfileScreen = ({ navigation, totalPoints = 0, selectedHabits = [], habitProgress = {}, getTotalStreak, getHighestStreak }) => {
  const { playClick } = useSoundContext();
  const rank = getRank(totalPoints);
  
  // Calculate total check-ins from all habits
  const totalCheckIns = selectedHabits.reduce((sum, habit) => {
    const progress = habitProgress[habit.id];
    return sum + (progress?.history?.length || 0);
  }, 0);
  
  // Get highest streak
  const highestStreak = getHighestStreak ? getHighestStreak() : 0;
  
  // Animation values for fade-in effect
  const fadeAnims = useRef([
    new Animated.Value(0),
    new Animated.Value(0),
    new Animated.Value(0),
    new Animated.Value(0),
    new Animated.Value(0),
  ]).current;

  const translateYAnims = useRef([
    new Animated.Value(30),
    new Animated.Value(30),
    new Animated.Value(30),
    new Animated.Value(30),
    new Animated.Value(30),
  ]).current;

  useEffect(() => {
    // Staggered fade-in animations
    const animations = fadeAnims.map((anim, index) =>
      Animated.parallel([
        Animated.timing(anim, {
          toValue: 1,
          duration: 500,
          delay: index * 100,
          useNativeDriver: true,
        }),
        Animated.timing(translateYAnims[index], {
          toValue: 0,
          duration: 500,
          delay: index * 100,
          useNativeDriver: true,
        }),
      ])
    );

    Animated.stagger(100, animations).start();
  }, []);

  const createFadeStyle = (index) => ({
    opacity: fadeAnims[index],
    transform: [{ translateY: translateYAnims[index] }],
  });

  // Calculate achievements
  const achievements = [
    { id: 1, name: 'First Step', desc: 'Complete your first check-in', emoji: '🎉', unlocked: totalCheckIns >= 1 },
    { id: 2, name: 'Week Warrior', desc: 'Build a 7-day streak', emoji: '🔥', unlocked: highestStreak >= 7 },
    { id: 3, name: 'Consistent', desc: 'Complete 30 check-ins', emoji: '💪', unlocked: totalCheckIns >= 30 },
    { id: 4, name: 'Dedicated', desc: 'Build a 30-day streak', emoji: '⭐', unlocked: highestStreak >= 30 },
    { id: 5, name: 'Century', desc: 'Earn 100 points', emoji: '💯', unlocked: totalPoints >= 100 },
    { id: 6, name: 'Elite', desc: 'Reach Master rank', emoji: '🏆', unlocked: rank.level >= 5 },
  ];

  const unlockedCount = achievements.filter(a => a.unlocked).length;

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
        {/* Header */}
        <View style={styles.header}>
          <Pressable onPress={() => { playClick(); navigation.goBack(); }} style={styles.backButton}>
            <Text style={styles.backIcon}>←</Text>
          </Pressable>
          <Text style={styles.headerTitle}>Profile</Text>
          <View style={{ width: 44 }} />
        </View>

        {/* Profile Card */}
        <Animated.View style={[styles.profileCard, createFadeStyle(0)]}>
          <View style={[styles.avatarRing, { borderColor: rank.color }]}>
            <View style={styles.avatar}>
              <Text style={styles.avatarEmoji}>{rank.emoji}</Text>
            </View>
          </View>
          <Text style={[styles.rankName, { color: rank.color }]}>{rank.name}</Text>
          <Text style={styles.rankSubtitle}>Level {rank.level}</Text>
          
          {/* XP Progress */}
          <View style={styles.xpContainer}>
            <AnimatedProgressBar 
              progress={rank.level < 6 ? (totalPoints % 100) / 100 : 1} 
              color={rank.color}
              height={6}
            />
            <Text style={styles.xpText}>{totalPoints} XP Total</Text>
          </View>
        </Animated.View>

        {/* Stats Grid */}
        <Animated.View style={[styles.statsGrid, createFadeStyle(1)]}>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{totalCheckIns}</Text>
            <Text style={styles.statLabel}>Check-ins</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{highestStreak}</Text>
            <Text style={styles.statLabel}>Best Streak</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{totalPoints}</Text>
            <Text style={styles.statLabel}>Points</Text>
          </View>
        </Animated.View>

        {/* Tracked Habits */}
        {selectedHabits.length > 0 && (
          <Animated.View style={[styles.habitCard, createFadeStyle(2)]}>
            <Text style={styles.sectionTitle}>Tracked Habits</Text>
            {selectedHabits.map(habit => {
              const progress = habitProgress[habit.id] || { streak: 0, history: [] };
              return (
                <View key={habit.id} style={styles.habitRow}>
                  <View style={[styles.habitIconBg, { backgroundColor: habit.color || '#6C63FF' }]}>
                    <Text style={styles.habitIcon}>{habit.icon}</Text>
                  </View>
                  <View style={styles.habitInfo}>
                    <Text style={styles.habitName}>{habit.name}</Text>
                    <Text style={styles.habitDesc}>{progress.streak} day streak • {progress.history.length} check-ins</Text>
                  </View>
                </View>
              );
            })}
          </Animated.View>
        )}

        {/* Weekly Activity */}
        <Animated.View style={[styles.weeklyCard, createFadeStyle(3)]}>
          <Text style={styles.sectionTitle}>This Week</Text>
          <WeeklyActivityChart history={selectedHabits.reduce((all, h) => [...all, ...(habitProgress[h.id]?.history || [])], [])} />
        </Animated.View>

        {/* Achievements */}
        <Animated.View style={[styles.achievementsCard, createFadeStyle(4)]}>
          <View style={styles.achievementsHeader}>
            <Text style={styles.sectionTitle}>Achievements</Text>
            <Text style={styles.achievementsCount}>{unlockedCount}/{achievements.length}</Text>
          </View>
          <View style={styles.achievementsGrid}>
            {achievements.map((achievement) => (
              <View
                key={achievement.id}
                style={[
                  styles.achievementItem,
                  !achievement.unlocked && styles.achievementLocked,
                ]}
              >
                <View style={[
                  styles.achievementIcon,
                  !achievement.unlocked && styles.achievementIconLocked,
                ]}>
                  <Text style={styles.achievementEmoji}>
                    {achievement.unlocked ? achievement.emoji : '🔒'}
                  </Text>
                </View>
                <Text style={[
                  styles.achievementName,
                  !achievement.unlocked && styles.achievementNameLocked,
                ]}>
                  {achievement.name}
                </Text>
              </View>
            ))}
          </View>
        </Animated.View>

        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
};

export default ProfileScreen;
