/**
 * AnimatedChart - Bars rising smoothly from 0 to full height
 */
import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';

const AnimatedChart = ({ data, maxValue, height = 150, barColor = '#6C63FF' }) => {
  const animatedValues = useRef(data.map(() => new Animated.Value(0))).current;

  useEffect(() => {
    // Reset all values
    animatedValues.forEach((anim) => anim.setValue(0));

    // Animate bars with staggered delay
    Animated.stagger(
      100,
      animatedValues.map((anim, index) =>
        Animated.spring(anim, {
          toValue: data[index].value / maxValue,
          friction: 8,
          tension: 40,
          useNativeDriver: false, // Can't use native driver for height
        })
      )
    ).start();
  }, [data]);

  return (
    <View style={styles.container}>
      <View style={[styles.chartContainer, { height }]}>
        {data.map((item, index) => {
          const barHeight = animatedValues[index].interpolate({
            inputRange: [0, 1],
            outputRange: [0, height - 20],
          });

          return (
            <View key={item.label} style={styles.barWrapper}>
              <View style={styles.barContainer}>
                <Animated.View
                  style={[
                    styles.bar,
                    {
                      height: barHeight,
                      backgroundColor: item.color || barColor,
                    },
                  ]}
                >
                  {item.value > 0 && (
                    <Animated.Text style={styles.barValue}>
                      {item.value}
                    </Animated.Text>
                  )}
                </Animated.View>
              </View>
              <Text style={styles.barLabel}>{item.label}</Text>
            </View>
          );
        })}
      </View>
    </View>
  );
};

// Weekly Activity Chart Component
export const WeeklyActivityChart = ({ history = [] }) => {
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  
  const getWeekData = () => {
    const now = new Date();
    const weekData = [];

    for (let i = 6; i >= 0; i--) {
      const date = new Date(now);
      date.setDate(date.getDate() - i);
      const dateStr = date.toISOString().split('T')[0];
      const dayIndex = date.getDay();
      const dayLabel = days[dayIndex === 0 ? 6 : dayIndex - 1];
      const completed = history.includes(dateStr);

      weekData.push({
        label: dayLabel,
        value: completed ? 1 : 0,
        color: completed ? '#4CAF50' : '#E0E0E0',
      });
    }

    return weekData;
  };

  const data = getWeekData();

  return (
    <View style={styles.weeklyContainer}>
      {data.map((item, index) => (
        <AnimatedBar
          key={index}
          label={item.label}
          filled={item.value === 1}
          delay={index * 100}
        />
      ))}
    </View>
  );
};

// Single animated bar for weekly view
const AnimatedBar = ({ label, filled, delay }) => {
  const animValue = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(animValue, {
      toValue: filled ? 1 : 0.15,
      duration: 600,
      delay,
      useNativeDriver: false,
    }).start();
  }, [filled]);

  const barHeight = animValue.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 60],
  });

  const backgroundColor = animValue.interpolate({
    inputRange: [0, 0.15, 1],
    outputRange: ['#E0E0E0', '#E0E0E0', '#4CAF50'],
  });

  return (
    <View style={styles.weeklyBarWrapper}>
      <View style={styles.weeklyBarContainer}>
        <Animated.View
          style={[
            styles.weeklyBar,
            {
              height: barHeight,
              backgroundColor,
            },
          ]}
        />
      </View>
      <Text style={styles.weeklyLabel}>{label}</Text>
    </View>
  );
};

// Progress Bar Component
export const AnimatedProgressBar = ({ 
  progress, 
  height = 8, 
  color = '#6C63FF',
  backgroundColor = '#F0F0F0',
  showLabel = false,
}) => {
  const animValue = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(animValue, {
      toValue: progress,
      duration: 800,
      useNativeDriver: false,
    }).start();
  }, [progress]);

  const width = animValue.interpolate({
    inputRange: [0, 1],
    outputRange: ['0%', '100%'],
  });

  return (
    <View style={styles.progressContainer}>
      <View style={[styles.progressBg, { height, backgroundColor }]}>
        <Animated.View
          style={[
            styles.progressFill,
            {
              width,
              backgroundColor: color,
            },
          ]}
        />
      </View>
      {showLabel && (
        <Text style={styles.progressLabel}>{Math.round(progress * 100)}%</Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  chartContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    paddingTop: 20,
  },
  barWrapper: {
    flex: 1,
    alignItems: 'center',
    marginHorizontal: 4,
  },
  barContainer: {
    flex: 1,
    width: '100%',
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  bar: {
    width: '80%',
    borderRadius: 8,
    minHeight: 4,
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingTop: 4,
  },
  barValue: {
    fontSize: 10,
    fontWeight: '600',
    color: '#FFF',
  },
  barLabel: {
    fontSize: 11,
    color: '#888',
    marginTop: 8,
  },
  // Weekly styles
  weeklyContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    height: 100,
    paddingTop: 20,
  },
  weeklyBarWrapper: {
    flex: 1,
    alignItems: 'center',
  },
  weeklyBarContainer: {
    height: 60,
    width: 20,
    justifyContent: 'flex-end',
    borderRadius: 10,
    overflow: 'hidden',
    backgroundColor: '#F5F5F5',
  },
  weeklyBar: {
    width: '100%',
    borderRadius: 10,
  },
  weeklyLabel: {
    fontSize: 10,
    color: '#888',
    marginTop: 8,
  },
  // Progress bar styles
  progressContainer: {
    width: '100%',
  },
  progressBg: {
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 4,
  },
  progressLabel: {
    fontSize: 12,
    color: '#666',
    marginTop: 4,
    textAlign: 'right',
  },
});

export default AnimatedChart;
