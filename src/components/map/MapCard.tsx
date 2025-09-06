import React from 'react';
import { StyleSheet, View, Pressable } from 'react-native';
import MapView, { Marker, PROVIDER_GOOGLE } from 'react-native-maps';

type Props = {
  latitude: number;
  longitude: number;
  title?: string;
  description?: string;
  onPress?: () => void;
};

export default function MapCard({ latitude, longitude, title, description, onPress }: Props) {
  const region = {
    latitude,
    longitude,
    latitudeDelta: 0.01,
    longitudeDelta: 0.01
  };
  return (
    <View style={styles.card}>
      <MapView style={StyleSheet.absoluteFill} provider={PROVIDER_GOOGLE} initialRegion={region}>
        <Marker coordinate={{ latitude, longitude }} title={title} description={description} />
      </MapView>
      {onPress ? <Pressable accessibilityLabel="Open full map" onPress={onPress} style={StyleSheet.absoluteFill} /> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    marginHorizontal: 16,
    height: 220,
    borderRadius: 16,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#BFD7C9',
    backgroundColor: '#EAF3EE'
  }
});
