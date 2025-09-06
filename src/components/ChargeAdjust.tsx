import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { colors, spacing, typography } from '@/theme';

type Props = {
  limit: number; // 50..100
  onChange: (next: number) => void;
};

export default function ChargeAdjust({ limit, onChange }: Props) {
  const dec = () => onChange(Math.max(50, Math.round(limit - 10)));
  const inc = () => onChange(Math.min(100, Math.round(limit + 10)));
  return (
    <View style={styles.card}>
      <Text style={styles.label}>Charge Limit</Text>
      <Text style={styles.value}>{limit}%</Text>
      <View style={styles.row}> 
        <Pressable style={styles.pill} onPress={dec}><Text style={styles.pillText}>-10%</Text></Pressable>
        <Pressable style={styles.pill} onPress={inc}><Text style={styles.pillText}>+10%</Text></Pressable>
      </View>
      <View style={styles.barWrap}>
        <View style={[styles.barFill, { width: `${limit}%` }]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: 14,
    padding: spacing.xl
  },
  label: { color: colors.subtext },
  value: { color: colors.text, ...typography.value },
  row: { flexDirection: 'row', gap: spacing.md, marginTop: spacing.md },
  pill: { backgroundColor: colors.border, paddingVertical: spacing.sm, paddingHorizontal: spacing.lg, borderRadius: 999 },
  pillText: { color: colors.text, fontWeight: '600' },
  barWrap: { height: 8, backgroundColor: '#0E1836', borderRadius: 6, marginTop: spacing.lg, overflow: 'hidden' },
  barFill: { height: 8, backgroundColor: colors.primary }
});

