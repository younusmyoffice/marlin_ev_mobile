import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';

type Props = {
  type: 'battery' | 'petrol';
  label: string;
  percent: number; // 0..100
  rightText: string;
};

export default function LabeledBar({ type, label, percent, rightText }: Props) {
  const segments = 12;
  const activeCount = Math.round((Math.max(0, Math.min(100, percent)) / 100) * segments);
  const activeColor = type === 'battery' ? '#22C55E' : '#F4D03F';
  const idleColor = '#E6EDE8';
  return (
    <View style={styles.wrap}>
      <View style={styles.rowTop}>
        <View style={styles.leftLabel}>
          {type === 'battery' ? (
            <Ionicons name="flash" color="#1C7C3A" size={18} />
          ) : (
            <MaterialCommunityIcons name="gas-station" color="#B09A18" size={18} />
          )}
          <Text style={styles.label}>{label}</Text>
        </View>
        <Text style={styles.right}>{rightText}</Text>
      </View>
      <View style={styles.rowBar}>
        {Array.from({ length: segments }).map((_, i) => (
          <View
            key={i}
            style={[styles.segment, { backgroundColor: i < activeCount ? activeColor : idleColor }]}
          />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { paddingHorizontal: 16, marginTop: 6 },
  rowTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 6 },
  leftLabel: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  label: { color: '#2B4D3D', fontWeight: '600' },
  right: { color: '#0C3B2E', fontWeight: '800' },
  rowBar: { flexDirection: 'row', gap: 4, alignItems: 'center' },
  segment: { flex: 1, height: 12, borderRadius: 3 }
});

