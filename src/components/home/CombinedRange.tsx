import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

type Props = { valueKm: number };

export default function CombinedRange({ valueKm }: Props) {
  return (
    <View style={styles.wrap}>
      <Text style={styles.value}>{valueKm} km</Text>
      <Text style={styles.sub}>Combined Range</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { alignItems: 'center', paddingVertical: 10 },
  value: { fontSize: 34, fontWeight: '800', color: '#0C3B2E' },
  sub: { color: '#4E6E61' }
});

