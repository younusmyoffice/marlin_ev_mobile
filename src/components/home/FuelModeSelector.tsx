import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';

export type FuelMode = 'ECO' | 'CITY' | 'SPORTS';

export default function FuelModeSelector({ mode, onChange }: { mode: FuelMode; onChange: (m: FuelMode) => void }) {
  return (
    <View style={styles.row}>
      <FuelPill label="ECO" icon={<Ionicons name="leaf-outline" size={18} color={mode === 'ECO' ? '#1C7C3A' : '#2B4D3D'} />} active={mode === 'ECO'} onPress={() => onChange('ECO')} />
      <FuelPill label="CITY" icon={<MaterialCommunityIcons name="motorbike" size={18} color={mode === 'CITY' ? '#1C7C3A' : '#2B4D3D'} />} active={mode === 'CITY'} onPress={() => onChange('CITY')} />
      <FuelPill label="SPORTS" icon={<Ionicons name="speedometer-outline" size={18} color={mode === 'SPORTS' ? '#1C7C3A' : '#2B4D3D'} />} active={mode === 'SPORTS'} onPress={() => onChange('SPORTS')} />
    </View>
  );
}

function FuelPill({ label, icon, active, onPress }: { label: string; icon: React.ReactNode; active: boolean; onPress: () => void }) {
  return (
    <Pressable onPress={onPress} style={[styles.pill, active && styles.pillActive]}>
      <View style={[styles.iconBox, active && styles.iconBoxActive]}>{icon}</View>
      <Text style={[styles.text, active && styles.textActive]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: 14, justifyContent: 'space-between', paddingHorizontal: 16 },
  pill: { flex: 1, backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#D6E6DA', borderRadius: 14, paddingVertical: 14, alignItems: 'center' },
  pillActive: { backgroundColor: '#CFF6D9', borderColor: '#22C55E', shadowColor: '#22C55E', shadowOpacity: 0.2, shadowRadius: 8 },
  iconBox: { width: 28, height: 28, borderRadius: 14, alignItems: 'center', justifyContent: 'center', backgroundColor: '#EAF3EE' },
  iconBoxActive: { backgroundColor: '#BFEFCF' },
  text: { marginTop: 4, color: '#2B4D3D', fontWeight: '600' },
  textActive: { color: '#1C7C3A' }
});

