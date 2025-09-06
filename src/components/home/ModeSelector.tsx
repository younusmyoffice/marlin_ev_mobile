import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';

type Mode = 'ELECTRIC' | 'PETROL' | 'HYBRID';

type Props = {
  mode: Mode;
  onChange: (m: Mode) => void;
};

export default function ModeSelector({ mode, onChange }: Props) {
  return (
    <View style={styles.row}>
      <ModePill label="ELECTRIC" icon={<Ionicons name="flash" size={18} color={mode === 'ELECTRIC' ? '#1C7C3A' : '#2B4D3D'} />} active={mode === 'ELECTRIC'} onPress={() => onChange('ELECTRIC')} />
      <ModePill label="PETROL" icon={<MaterialCommunityIcons name="gas-station" size={18} color={mode === 'PETROL' ? '#1C7C3A' : '#2B4D3D'} />} active={mode === 'PETROL'} onPress={() => onChange('PETROL')} />
      <ModePill label="HYBRID" icon={<Ionicons name="battery-half" size={18} color={mode === 'HYBRID' ? '#1C7C3A' : '#2B4D3D'} />} active={mode === 'HYBRID'} onPress={() => onChange('HYBRID')} />
    </View>
  );
}

function ModePill({ label, icon, active, onPress }: { label: string; icon: React.ReactNode; active: boolean; onPress: () => void }) {
  return (
    <Pressable onPress={onPress} style={[styles.pill, active && styles.pillActive]}> 
      <View style={[styles.iconBox, active && styles.iconBoxActive]}>{icon}</View>
      <Text style={[styles.pillText, active && styles.pillTextActive]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: 14, justifyContent: 'space-between', paddingHorizontal: 16, paddingTop: 10 },
  pill: { flex: 1, backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#D6E6DA', borderRadius: 14, paddingVertical: 14, alignItems: 'center' },
  pillActive: { backgroundColor: '#E5F9EA', borderColor: '#22C55E', shadowColor: '#22C55E', shadowOpacity: 0.2, shadowRadius: 8 },
  iconBox: { width: 28, height: 28, borderRadius: 14, alignItems: 'center', justifyContent: 'center', backgroundColor: '#EAF3EE' },
  iconBoxActive: { backgroundColor: '#CFF6D9' },
  pillText: { marginTop: 4, color: '#2B4D3D', fontWeight: '600' },
  pillTextActive: { color: '#1C7C3A' }
});
