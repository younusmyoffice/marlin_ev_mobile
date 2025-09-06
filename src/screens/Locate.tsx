import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import HomeHeader from '@/components/home/HomeHeader';
import VehicleHero from '@/components/home/VehicleHero';
import SectionTitle from '@/components/home/SectionTitle';
import MapCard from '@/components/map/MapCard';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '@/navigation/AppNavigator';

type Props = NativeStackScreenProps<RootStackParamList, any>;

export default function Locate({ navigation }: Props) {
  return (
    <LinearGradient colors={["#EAF7EC", "#FFFFFF"]} style={{ flex: 1 }}>
      <HomeHeader title="Marlin" subtitle="HYBRID" />
      <VehicleHero />
      <SectionTitle title="Swapping Station" />
      <MapCard
        latitude={25.2048}
        longitude={55.2708}
        title="Nearest Swap Station"
        description="Lorem ipsum"
        onPress={() => navigation.navigate('MapFull', { latitude: 25.2048, longitude: 55.2708, title: 'Nearest Swap Station' })}
      />

      <View style={styles.rowDot}>
        <View style={styles.dot} />
        <Text style={styles.subtitle}>Nearest Swap Station - Lorem ipsum</Text>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  rowDot: { flexDirection: 'row', alignItems: 'center', marginHorizontal: 16, marginTop: 12 },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#22C55E', marginRight: 8 },
  subtitle: { color: '#2B4D3D', fontStyle: 'italic' }
});
