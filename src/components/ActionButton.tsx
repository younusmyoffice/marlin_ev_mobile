import React from 'react';
import { Pressable, Text, StyleSheet, ViewStyle } from 'react-native';
import { colors, spacing } from '@/theme';

type Props = {
  title: string;
  onPress?: () => void;
  variant?: 'primary' | 'surface';
  style?: ViewStyle;
};

export default function ActionButton({ title, onPress, variant = 'primary', style }: Props) {
  const bg = variant === 'primary' ? colors.primary : colors.surface;
  const fg = variant === 'primary' ? colors.primaryText : colors.text;
  return (
    <Pressable onPress={onPress} style={[styles.button, { backgroundColor: bg }, style]}>
      <Text style={[styles.text, { color: fg }]}>{title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    borderRadius: 10,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg
  },
  text: { textAlign: 'center', fontWeight: '700' }
});

