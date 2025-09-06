import React, { useState } from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import HomeHeader from '@/components/home/HomeHeader';
import VehicleHero from '@/components/home/VehicleHero';
import SectionTitle from '@/components/home/SectionTitle';
import FuelModeSelector, { FuelMode } from '@/components/home/FuelModeSelector';
import ModeSelector from '@/components/home/ModeSelector';

export default function BikeMode() {
  const [fuelMode, setFuelMode] = useState<FuelMode>('CITY');
  const [powerMode, setPowerMode] = useState<'ELECTRIC' | 'PETROL' | 'HYBRID'>('ELECTRIC');

  return (
    <LinearGradient colors={["#EAF7EC", "#FFFFFF"]} style={{ flex: 1 }}>
      <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 32 }}>
        <HomeHeader title="Marlin" subtitle="HYBRID" />
        <VehicleHero />

        <SectionTitle title="Fule Mode" />
        <FuelModeSelector mode={fuelMode} onChange={setFuelMode} />

        <SectionTitle title="Power Mode" />
        <ModeSelector mode={powerMode} onChange={setPowerMode} />
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 }
});

