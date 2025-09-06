import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function ModeRangeRow({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.row}>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.line} />
      <Text style={styles.value}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, marginTop: 14 },
  label: { width: 70, color: '#7E9A8D', fontWeight: '700', letterSpacing: 1 },
  line: { flex: 1, height: 2, marginHorizontal: 12, backgroundColor: '#E3EBE6', borderRadius: 2 },
  value: { width: 64, textAlign: 'right', color: '#0C3B2E', fontWeight: '800' }
});

