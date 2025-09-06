import React from 'react';
import { View, Text, StyleSheet, ViewStyle } from 'react-native';
import { colors, spacing } from '@/theme';

type Props = {
  percent: number; // 0-100
  style?: ViewStyle;
};

export default function BatteryGauge({ percent, style }: Props) {
  const clamped = Math.max(0, Math.min(100, Math.round(percent)));
  return (
    <View style={[styles.container, style]}> 
      <View style={styles.battery}>
        <View style={[styles.fill, { width: `${clamped}%`, backgroundColor: clamped < 20 ? colors.danger : colors.primary }]} />
      </View>
      <Text style={styles.text}>{clamped}%</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: 'center' },
  battery: {
    width: 220,
    height: 24,
    borderColor: colors.border,
    borderWidth: 2,
    borderRadius: 6,
    overflow: 'hidden',
    backgroundColor: '#0E1836'
  },
  fill: { height: '100%' },
  text: { color: colors.text, marginTop: spacing.sm, fontWeight: '600' }
});

