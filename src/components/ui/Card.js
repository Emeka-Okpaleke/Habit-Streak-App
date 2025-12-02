/**
 * Card Component
 * Generic card wrapper with shadow
 */
import React from 'react';
import { View, StyleSheet } from 'react-native';
import { colors, spacing, borderRadius, shadows } from '../../styles';

const Card = ({ children, style, variant = 'default' }) => {
  return (
    <View style={[
      styles.card, 
      variant === 'flat' && styles.flat,
      style
    ]}>
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    ...shadows.medium,
  },
  flat: {
    ...shadows.small,
  },
});

export default Card;
