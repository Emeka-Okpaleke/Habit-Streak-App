/**
 * HistoryScreen - View check-in history and stats
 */
import React from 'react';
import { View, Text, ScrollView, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { formatDateForDisplay } from '../utils/date';
import { useSoundContext } from '../context/SoundContext';
import { historyStyles as styles } from '../styles';

const HistoryScreen = ({ navigation, selectedHabits = [], habitProgress = {}, totalPoints = 0, getTotalStreak }) => {
  const { playClick } = useSoundContext();
  // Combine all history from all habits
  const allHistory = [];
  selectedHabits.forEach(habit => {
    const progress = habitProgress[habit.id];
    if (progress?.history) {
      progress.history.forEach(date => {
        allHistory.push({ date, habit });
      });
    }
  });
  
  // Sort by date descending
  allHistory.sort((a, b) => new Date(b.date) - new Date(a.date));
  const recentHistory = allHistory.slice(0, 30);
  
  // Calculate totals
  const totalCheckIns = allHistory.length;
  const highestStreak = Math.max(0, ...selectedHabits.map(h => habitProgress[h.id]?.streak || 0));

  // Calculate weekly stats - count unique check-ins this week
  const getWeeklyStats = () => {
    const now = new Date();
    const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
    return allHistory.filter(item => new Date(item.date) >= weekAgo).length;
  };

  const weeklyCheckIns = getWeeklyStats();
  
  // Get combined history dates for calendar
  const historyDates = [...new Set(allHistory.map(item => item.date))];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
        {/* Header */}
        <View style={styles.header}>
          <Pressable onPress={() => { playClick(); navigation.goBack(); }} style={styles.backButton}>
            <Text style={styles.backIcon}>←</Text>
          </Pressable>
          <Text style={styles.headerTitle}>Your Progress</Text>
          <View style={{ width: 44 }} />
        </View>

        {/* Habits Summary */}
        <View style={styles.habitsCard}>
          {selectedHabits.map(habit => {
            const progress = habitProgress[habit.id] || { streak: 0, history: [] };
            return (
              <View key={habit.id} style={styles.habitRow}>
                <View style={[styles.habitIconBg, { backgroundColor: habit.color || '#6C63FF' }]}>
                  <Text style={styles.habitIcon}>{habit.icon}</Text>
                </View>
                <View style={styles.habitInfo}>
                  <Text style={styles.habitName}>{habit.name}</Text>
                  <Text style={styles.habitLabel}>{progress.history.length} check-ins</Text>
                </View>
                <View style={styles.streakBadge}>
                  <Text style={styles.streakValue}>{progress.streak}</Text>
                  <Text style={styles.streakLabel}>🔥</Text>
                </View>
              </View>
            );
          })}
        </View>

        {/* Stats Overview */}
        <Text style={styles.sectionTitle}>Overview</Text>
        <View style={styles.statsGrid}>
          <View style={[styles.statCard, { backgroundColor: '#EDE7F6' }]}>
            <Text style={[styles.statValue, { color: '#7C4DFF' }]}>{totalCheckIns}</Text>
            <Text style={styles.statLabel}>Total Check-ins</Text>
          </View>
          <View style={[styles.statCard, { backgroundColor: '#FFF3E0' }]}>
            <Text style={[styles.statValue, { color: '#FF9800' }]}>{highestStreak} 🔥</Text>
            <Text style={styles.statLabel}>Best Streak</Text>
          </View>
          <View style={[styles.statCard, { backgroundColor: '#E8F5E9' }]}>
            <Text style={[styles.statValue, { color: '#4CAF50' }]}>{weeklyCheckIns}</Text>
            <Text style={styles.statLabel}>This Week</Text>
          </View>
          <View style={[styles.statCard, { backgroundColor: '#E3F2FD' }]}>
            <Text style={[styles.statValue, { color: '#2196F3' }]}>{totalPoints}</Text>
            <Text style={styles.statLabel}>Total Points</Text>
          </View>
        </View>

        {/* Weekly Progress */}
        <Text style={styles.sectionTitle}>This Week</Text>
        <View style={styles.weekCard}>
          <View style={styles.weekDays}>
            {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, i) => {
              const date = new Date();
              date.setDate(date.getDate() - (6 - i));
              const dateStr = date.toISOString().split('T')[0];
              const completed = historyDates.includes(dateStr);
              const isToday = i === 6;
              
              return (
                <View key={i} style={styles.dayColumn}>
                  <Text style={styles.dayLabel}>{day}</Text>
                  <View style={[
                    styles.dayCircle,
                    completed && styles.dayCompleted,
                    isToday && !completed && styles.dayToday,
                  ]}>
                    {completed ? (
                      <Text style={styles.dayCheck}>✓</Text>
                    ) : (
                      <Text style={[styles.dayDot, isToday && styles.dayDotToday]}>•</Text>
                    )}
                  </View>
                </View>
              );
            })}
          </View>
          <View style={styles.weekProgress}>
            <View style={styles.weekProgressBar}>
              <View style={[styles.weekProgressFill, { width: `${(weeklyCheckIns / 7) * 100}%` }]} />
            </View>
            <Text style={styles.weekProgressText}>{weeklyCheckIns} check-ins this week</Text>
          </View>
        </View>

        {/* Recent Activity */}
        <Text style={styles.sectionTitle}>Recent Activity</Text>
        
        {recentHistory.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyEmoji}>🌟</Text>
            <Text style={styles.emptyTitle}>No check-ins yet</Text>
            <Text style={styles.emptyText}>Complete your first check-in to start tracking!</Text>
          </View>
        ) : (
          <View style={styles.activityCard}>
            {recentHistory.slice(0, 10).map((item, index) => (
              <View
                key={`${item.date}-${item.habit.id}-${index}`}
                style={[
                  styles.activityItem,
                  index !== Math.min(recentHistory.length - 1, 9) && styles.activityItemBorder
                ]}
              >
                <View style={[styles.activityIcon, { backgroundColor: item.habit.color || '#6C63FF' }]}>
                  <Text style={styles.activityCheck}>{item.habit.icon}</Text>
                </View>
                <View style={styles.activityInfo}>
                  <Text style={styles.activityDate}>{formatDateForDisplay(item.date)}</Text>
                  <Text style={styles.activityHabit}>{item.habit.name}</Text>
                </View>
                <View style={styles.activityPoints}>
                  <Text style={styles.activityPointsValue}>+10</Text>
                  <Text style={styles.activityPointsLabel}>pts</Text>
                </View>
              </View>
            ))}
          </View>
        )}

        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
};

export default HistoryScreen;
