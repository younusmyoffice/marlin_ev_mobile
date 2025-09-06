import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function About() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>About</Text>
      <Text style={styles.sub}>EV Control App v0.1.0</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F3FAF5', alignItems: 'center', justifyContent: 'center' },
  text: { color: '#0C3B2E', fontWeight: '800', fontSize: 18 },
  sub: { color: '#2B4D3D', marginTop: 8 }
});

