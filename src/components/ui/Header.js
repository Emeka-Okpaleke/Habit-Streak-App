/**
 * Header Component
 * Reusable header with back button and title
 */
import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { useSoundContext } from '../../context/SoundContext';
import { colors, spacing, borderRadius, shadows } from '../../styles';

const Header = ({ 
  title, 
  onBack, 
  rightButtons = [],
  showBack = true,
}) => {
  const { playClick } = useSoundContext();

  const handleBack = () => {
    playClick();
    onBack?.();
  };

  return (
    <View style={styles.header}>
      {showBack ? (
        <Pressable onPress={handleBack} style={styles.backButton}>
          <Text style={styles.backIcon}>←</Text>
        </Pressable>
      ) : (
        <View style={styles.placeholder} />
      )}
      
      <Text style={styles.title}>{title}</Text>
      
      <View style={styles.rightContainer}>
        {rightButtons.map((button, index) => (
          <Pressable 
            key={index}
            onPress={() => { playClick(); button.onPress?.(); }}
            style={styles.headerButton}
          >
            <Text style={styles.headerButtonIcon}>{button.icon}</Text>
          </Pressable>
        ))}
        {rightButtons.length === 0 && <View style={styles.placeholder} />}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.md,
  },
  backButton: {
    width: 44,
    height: 44,
    borderRadius: borderRadius.md,
    backgroundColor: colors.card,
    justifyContent: 'center',
    alignItems: 'center',
    ...shadows.small,
  },
  backIcon: {
    fontSize: 24,
    color: colors.textPrimary,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  rightContainer: {
    flexDirection: 'row',
  },
  headerButton: {
    width: 40,
    height: 40,
    borderRadius: borderRadius.md,
    backgroundColor: colors.card,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: spacing.sm,
    ...shadows.small,
  },
  headerButtonIcon: {
    fontSize: 18,
  },
  placeholder: {
    width: 44,
  },
});

export default Header;
