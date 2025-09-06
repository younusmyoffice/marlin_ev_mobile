import React from 'react';
import { View, Text, StyleSheet, ImageBackground, ViewStyle } from 'react-native';
import { colors, spacing, typography } from '@/theme';
import { refImages } from '@/assets';

type Props = {
  name: string;
  batteryPercent: number;
  rangeKm: number;
  style?: ViewStyle;
};

export default function VehicleCard({ name, batteryPercent, rangeKm, style }: Props) {
  return (
    <ImageBackground source={refImages.screen1} imageStyle={{ opacity: 0.2, borderRadius: 16 }} style={[styles.card, style]}>
      <Text style={styles.title}>{name}</Text>
      <View style={{ height: spacing.sm }} />
      <Text style={styles.kv}>Battery: {batteryPercent}%</Text>
      <Text style={styles.kv}>Range: {rangeKm} km</Text>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: 16,
    padding: spacing.xl
  },
  title: { color: colors.text, ...typography.title },
  kv: { color: colors.text, marginTop: spacing.xs }
});

