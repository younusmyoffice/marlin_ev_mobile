import React, { useState } from 'react';
import { ScrollView, View, StyleSheet, Text } from 'react-native';
import HomeHeader from '@/components/home/HomeHeader';
import VehicleHero from '@/components/home/VehicleHero';
import RangeRow from '@/components/home/RangeRow';
import LabeledBar from '@/components/home/LabeledBar';
import CombinedRange from '@/components/home/CombinedRange';
import ModeSelector from '@/components/home/ModeSelector';
import { LinearGradient } from 'expo-linear-gradient';

export default function Home() {
  const [mode, setMode] = useState<'ELECTRIC' | 'PETROL' | 'HYBRID'>('ELECTRIC');
  return (
    <LinearGradient colors={["#EAF7EC", "#FFFFFF"]} style={{ flex: 1 }}>
      <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 2 }}>
        <HomeHeader title="Marlin" subtitle="HYBRID" />
        <VehicleHero />
        <View style={{ height: 8 }} />
        <Text style={styles.hi}>Hi Rider!</Text>
        <View style={styles.divider} />
        <RangeRow label="Range" value="70 km" />
        <LabeledBar type="battery" label="Battery Percentage" percent={75} rightText="75% / 35°C" />
        <LabeledBar type="petrol" label="Petrol" percent={50} rightText="5 ltr" />
        <CombinedRange valueKm={100} />
        <ModeSelector mode={mode} onChange={setMode} />
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  hi: { color: '#2B4D3D', textAlign: 'center', marginTop: 10 , paddingTop:  50 , fontSize: 24, fontWeight: '700' },
  divider: { height: 1, backgroundColor: '#E1EEE6', marginHorizontal: 16, marginTop: 10, marginBottom: 8 }
});
