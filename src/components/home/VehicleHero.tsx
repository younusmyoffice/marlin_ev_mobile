import React from 'react';
import { Image, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { refImages } from '@/assets';

export default function VehicleHero() {
  return (
    <LinearGradient colors={["#EAF7EC", "#FFFFFF"]} style={styles.hero}>
      <Image source={refImages.screen1} style={styles.image} resizeMode="contain" />
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  hero: { height: 330, borderRadius: 16, marginHorizontal: 16, justifyContent: 'center', alignItems: 'center', overflow: 'hidden' },
  image: { width: '100%',  opacity: 0.95 }
});
