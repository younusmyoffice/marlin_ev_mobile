import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

type Props = {
  icon?: string;
  label: string;
  percent: number; // 0-100
  rightText?: string;
  activeColor?: string;
  idleColor?: string;
};

export default function SegmentedBar({ icon, label, percent, rightText, activeColor = '#2ECC71', idleColor = '#E0E0E0' }: Props) {
  const segments = 12;
  const activeCount = Math.round((Math.max(0, Math.min(100, percent)) / 100) * segments);
  return (
    <View style={styles.wrap}>
      <View style={styles.left}> 
        {icon ? <Text style={styles.icon}>{icon}</Text> : null}
        <Text style={styles.label}>{label}</Text>
      </View>
      <View style={styles.barArea}>
        {Array.from({ length: segments }).map((_, i) => (
          <View key={i} style={[styles.segment, { backgroundColor: i < activeCount ? activeColor : idleColor }]} />
        ))}
      </View>
      {rightText ? <Text style={styles.right}>{rightText}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 16, marginBottom: 10 },
  left: { width: 110, flexDirection: 'row', alignItems: 'center', gap: 8 },
  icon: { fontSize: 18 },
  label: { color: '#0C3B2E', fontWeight: '600' },
  barArea: { flex: 1, flexDirection: 'row', gap: 4, alignItems: 'center' },
  segment: { height: 12, flex: 1, borderRadius: 3 },
  right: { width: 90, textAlign: 'right', color: '#0C3B2E', fontWeight: '700' }
});

