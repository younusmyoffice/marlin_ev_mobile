import React, { useState } from 'react';
import { ScrollView, View, StyleSheet } from 'react-native';
import { colors, spacing } from '@/theme';
import { ActionButton, BatteryGauge, ChargeAdjust, ControlToggle, Header, StatTile, VehicleCard } from '@/components';

export default function ComponentsGallery() {
  const [climateOn, setClimateOn] = useState(false);
  const [limit, setLimit] = useState(80);

  return (
    <ScrollView style={styles.screen} contentContainerStyle={{ padding: spacing.xl }}>
      <Header title="EV Component Kit" subtitle="Design preview based on reference images" />

      <VehicleCard name="My EV" batteryPercent={72} rangeKm={284} style={{ marginBottom: spacing.xl }} />

      <View style={styles.row}> 
        <StatTile label="Battery" value="72%" />
        <StatTile label="Range" value="284 km" />
      </View>

      <BatteryGauge percent={72} style={{ marginVertical: spacing.xl }} />

      <ControlToggle label="Climate" value={climateOn} onChange={setClimateOn} />
      <ChargeAdjust limit={limit} onChange={setLimit} />

      <View style={{ height: spacing.xl }} />
      <ActionButton title="Lock Doors" />
      <View style={{ height: spacing.md }} />
      <ActionButton title="Honk" variant="surface" />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  row: { flexDirection: 'row', gap: spacing.md, marginBottom: spacing.xl }
});

