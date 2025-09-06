import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function SectionTitle({ title }: { title: string }) {
  return (
    <View style={styles.wrap}>
      <View style={styles.line} />
      <Text style={styles.text}>{title}</Text>
      <View style={styles.line} />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 16, marginTop: 18, marginBottom: 12 },
  line: { flex: 1, height: 1, backgroundColor: '#E1EEE6' },
  text: { color: '#0C3B2E', fontSize: 18, fontWeight: '800', letterSpacing: 0.2 }
});

