import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Slider from '@react-native-community/slider';
import Ionicons from '@expo/vector-icons/Ionicons';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';

type Props = {
  type: 'battery' | 'fuel';
  label: string;
  unit: string;
  min: number;
  max: number;
  step?: number;
  value: number;
  onChange: (v: number) => void;
};

export default function RangeCard({ type, label, unit, min, max, step = 1, value, onChange }: Props) {
  const color = type === 'battery' ? '#22C55E' : '#F4D03F';
  const icon = type === 'battery' ? (
    <Ionicons name="battery-half" size={20} color="#1C7C3A" />
  ) : (
    <MaterialCommunityIcons name="gas-station" size={20} color="#B09A18" />
  );

  return (
    <View style={styles.card}>
      <View style={styles.top}> 
        <View style={styles.leftLabel}>
          {icon}
          <Text style={styles.title}>{label}</Text>
        </View>
        <Text style={styles.value}>{Math.round(value)} {unit}</Text>
      </View>
      <Slider
        style={{ width: '100%', height: 40 }}
        minimumValue={min}
        maximumValue={max}
        step={step}
        value={value}
        minimumTrackTintColor={color}
        maximumTrackTintColor="#E6EDE8"
        thumbTintColor={color}
        onValueChange={onChange}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: '#FFFFFF', borderRadius: 14, borderWidth: 1, borderColor: '#D6E6DA', padding: 16, marginHorizontal: 16, marginTop: 12 },
  top: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  leftLabel: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  title: { color: '#2B4D3D', fontWeight: '700' },
  value: { color: '#0C3B2E', fontWeight: '800' }
});
