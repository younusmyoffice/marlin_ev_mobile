import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

type Props = { label: string; value: string };

export default function RangeRow({ label, value }: Props) {
  return (
    <View style={styles.wrap}>
      <Text style={styles.label}>{label} - <Text style={styles.value}>{value}</Text></Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { alignItems: 'center', paddingVertical: 12 },
  label: { color: '#3C6553', fontSize: 16 },
  value: { color: '#0C3B2E', fontWeight: '800' }
});

