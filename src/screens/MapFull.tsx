import React, { useEffect, useRef, useState } from 'react';
import { View, StyleSheet, Pressable, Text, Linking, Platform } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import HomeHeader from '@/components/home/HomeHeader';
import MapView, { Marker, PROVIDER_GOOGLE } from 'react-native-maps';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '@/navigation/AppNavigator';
import * as Location from 'expo-location';

type Props = NativeStackScreenProps<RootStackParamList, 'MapFull'>;

export default function MapFull({ route }: Props) {
  const { latitude, longitude, title } = route.params;
  const region = { latitude, longitude, latitudeDelta: 0.01, longitudeDelta: 0.01 };
  const [hasPerm, setHasPerm] = useState(false);
  const [loc, setLoc] = useState<{ latitude: number; longitude: number } | null>(null);
  const mapRef = useRef<MapView>(null);

  useEffect(() => {
    (async () => {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status === 'granted') {
        setHasPerm(true);
        try {
          const pos = await Location.getCurrentPositionAsync({});
          setLoc({ latitude: pos.coords.latitude, longitude: pos.coords.longitude });
        } catch {}
      }
    })();
  }, []);

  const openDirections = () => {
    const dest = `${latitude},${longitude}`;
    const url = Platform.select({
      ios: `http://maps.apple.com/?daddr=${dest}`,
      android: `https://www.google.com/maps/dir/?api=1&destination=${dest}`,
      default: `https://www.google.com/maps/dir/?api=1&destination=${dest}`
    });
    if (url) Linking.openURL(url).catch(() => {});
  };

  const recenter = () => {
    if (loc && mapRef.current) {
      mapRef.current.animateToRegion({ latitude: loc.latitude, longitude: loc.longitude, latitudeDelta: 0.01, longitudeDelta: 0.01 });
    }
  };

  return (
    <LinearGradient colors={["#EAF7EC", "#FFFFFF"]} style={{ flex: 1 }}>
      <HomeHeader title="Marlin" subtitle="HYBRID" />
      <View style={styles.mapFrame}>
        <MapView ref={mapRef} style={StyleSheet.absoluteFill} provider={PROVIDER_GOOGLE} initialRegion={region} showsUserLocation={hasPerm}>
          <Marker coordinate={{ latitude, longitude }} title={title || 'Swap Station'} />
        </MapView>
        <View style={styles.controls}>
          <Pressable style={styles.pill} onPress={recenter}><Text style={styles.pillText}>My Location</Text></Pressable>
          <Pressable style={[styles.pill, styles.primary]} onPress={openDirections}><Text style={[styles.pillText, styles.primaryText]}>Navigate</Text></Pressable>
        </View>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  mapFrame: {
    flex: 1,
    margin: 12,
    borderWidth: 2,
    borderColor: '#BAD9C9',
    borderRadius: 12,
    overflow: 'hidden'
  },
  controls: {
    position: 'absolute',
    left: 12,
    right: 12,
    bottom: 16,
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
  pill: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: '#D6E6DA'
  },
  pillText: { color: '#0C3B2E', fontWeight: '700' },
  primary: { backgroundColor: '#22C55E', borderColor: '#22C55E' },
  primaryText: { color: '#0B132B' }
});
