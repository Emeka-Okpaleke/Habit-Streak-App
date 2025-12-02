/**
 * Button Component
 * Customizable button with variants and sound
 */
import React from 'react';
import { Pressable, Text, StyleSheet } from 'react-native';
import * as Haptics from 'expo-haptics';
import { useSoundContext } from '../../context/SoundContext';
import { colors, spacing, borderRadius, shadows } from '../../styles';

const Button = ({ 
  title, 
  onPress, 
  variant = 'primary', // primary, secondary, success, outline
  size = 'medium', // small, medium, large
  disabled = false,
  icon,
  haptic = true,
  sound = 'click', // click, success, none
  style,
  textStyle,
}) => {
  const { playClick, playSuccess } = useSoundContext();

  const handlePress = () => {
    if (disabled) return;
    
    // Play sound
    if (sound === 'click') playClick();
    else if (sound === 'success') playSuccess();
    
    // Haptic feedback
    if (haptic) {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    }
    
    onPress?.();
  };

  const buttonStyles = [
    styles.button,
    styles[variant],
    styles[size],
    disabled && styles.disabled,
    style,
  ];

  const textStyles = [
    styles.text,
    styles[`${variant}Text`],
    styles[`${size}Text`],
    disabled && styles.disabledText,
    textStyle,
  ];

  return (
    <Pressable
      onPress={handlePress}
      disabled={disabled}
      style={({ pressed }) => [
        ...buttonStyles,
        pressed && !disabled && styles.pressed,
      ]}
    >
      {icon && <Text style={styles.icon}>{icon}</Text>}
      <Text style={textStyles}>{title}</Text>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: borderRadius.lg,
    ...shadows.medium,
  },
  pressed: {
    transform: [{ scale: 0.98 }],
    opacity: 0.9,
  },
  
  // Variants
  primary: {
    backgroundColor: colors.primary,
  },
  secondary: {
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
  },
  success: {
    backgroundColor: colors.success,
  },
  outline: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: colors.primary,
  },
  
  // Sizes
  small: {
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
  },
  medium: {
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
  },
  large: {
    paddingVertical: spacing.lg,
    paddingHorizontal: spacing.xl,
  },
  
  // Text styles
  text: {
    fontWeight: '700',
  },
  primaryText: {
    color: colors.textLight,
  },
  secondaryText: {
    color: colors.textPrimary,
  },
  successText: {
    color: colors.textLight,
  },
  outlineText: {
    color: colors.primary,
  },
  smallText: {
    fontSize: 14,
  },
  mediumText: {
    fontSize: 16,
  },
  largeText: {
    fontSize: 18,
  },
  
  // States
  disabled: {
    backgroundColor: colors.disabled,
    borderColor: colors.disabled,
  },
  disabledText: {
    color: colors.textMuted,
  },
  
  icon: {
    marginRight: spacing.sm,
    fontSize: 18,
  },
});

export default Button;
