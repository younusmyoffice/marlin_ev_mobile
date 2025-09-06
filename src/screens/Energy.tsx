import React, { useEffect, useRef, useState } from 'react';
import { ScrollView, StyleSheet, View, Text, Pressable, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import HomeHeader from '@/components/home/HomeHeader';
import CircleGauge from '@/components/common/CircleGauge';
import ModeRangeRow from '@/components/energy/ModeRangeRow';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useBleBattery } from '@/hooks/useBleBattery';

export default function Energy() {
  const pagerRef = useRef<ScrollView>(null);
  const [page, setPage] = useState(0); // 0 = Battery, 1 = Fuel
  const width = Dimensions.get('window').width;

  const go = (dir: -1 | 1) => {
    const next = Math.max(0, Math.min(1, page + dir));
    if (next !== page) {
      pagerRef.current?.scrollTo({ x: next * width, animated: true });
      setPage(next);
    }
  };

  const onMomentumEnd = (e: any) => {
    const idx = Math.round(e.nativeEvent.contentOffset.x / width);
    if (idx !== page) setPage(idx);
  };


  const { level, status, error, connect } = useBleBattery();

  const batteryPercent = level ?? 75;

  return (
    <LinearGradient colors={["#EAF7EC", "#FFFFFF"]} style={{ flex: 1 }}>
      <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 32 }}>
        <HomeHeader title="Marlin" subtitle="HYBRID" />
        <Text style={styles.sectionTitle}>{page === 0 ? 'ELECTRIC BATTERY' : 'FUEL'}</Text>

        <View style={styles.gaugeRow}>
          <Pressable style={styles.arrowBtn} accessibilityLabel="Previous" onPress={() => go(-1)}>
            <Ionicons name="chevron-back" size={20} color="#1C7C3A" />
          </Pressable>

          <ScrollView
            ref={pagerRef}
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            onMomentumScrollEnd={onMomentumEnd}
            contentContainerStyle={{ alignItems: 'center' }}
          >
            <View style={{ width, alignItems: 'center' }}>
              <CircleGauge percent={batteryPercent} size={240} stroke={18}>
                <View style={{ alignItems: 'center' }}>
                  <Text style={styles.percent}>{Math.round(batteryPercent)}%</Text>
                  <Text style={styles.note}>note</Text>
                </View>
              </CircleGauge>
            </View>
            <View style={{ width, alignItems: 'center' }}>
              <CircleGauge percent={60} size={240} stroke={18}>
                <View style={{ alignItems: 'center' }}>
                  <Text style={styles.percent}>5 ltr</Text>
                  <Text style={styles.note}>note</Text>
                </View>
              </CircleGauge>
            </View>
          </ScrollView>

          <Pressable style={styles.arrowBtn} accessibilityLabel="Next" onPress={() => go(1)}>
            <Ionicons name="chevron-forward" size={20} color="#1C7C3A" />
          </Pressable>
        </View>

        <Text style={styles.bikeName}>Bike Name/Model</Text>
        <Text style={styles.rangeLabel}>Range</Text>
        {page === 0 ? (
          <View style={styles.bleRow}>
            <Pressable style={[styles.pill, styles.primary]} onPress={connect}>
              <Text style={[styles.pillText, styles.primaryText]}>{status === 'scanning' ? 'Scanning…' : 'Scan Battery (BLE)'}</Text>
            </Pressable>
            <Text style={styles.bleStatus}>
              {error ? `Error: ${error}` : status === 'connected' ? 'Connected' : ''}
            </Text>
          </View>
        ) : null}
        {page === 0 ? (
          <>
            <ModeRangeRow label="ECO" value="70km" />
            <ModeRangeRow label="CITY" value="60km" />
            <ModeRangeRow label="SPORT" value="40km" />
          </>
        ) : null}
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  sectionTitle: { textAlign: 'center', color: '#0C3B2E', fontSize: 33, fontWeight: '800', marginTop: 8, letterSpacing: 1 },
  bleRow: { flexDirection: 'row', alignItems: 'center', textAlign: 'center', justifyContent: 'space-between', paddingHorizontal: 16, marginTop: 8},
  gaugeRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, marginTop: 12 },
  arrowBtn: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#E8F5E9', alignItems: 'center', justifyContent: 'center' },
  percent: { fontSize: 44, fontWeight: '900', color: '#0C3B2E' },
  note: { marginTop: 4, color: '#0C3B2E', fontStyle: 'italic', fontWeight: '600' },
  bikeName: { textAlign: 'center', color: '#0C3B2E', fontWeight: '800', fontSize: 18, marginTop: 10 },
  rangeLabel: { textAlign: 'center', color: '#2B4D3D', fontStyle: 'italic', marginTop: 4 },
  pill: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: '#D6E6DA'
  },
  pillText: { color: '#0C3B2E', fontWeight: '700' },
  primary: { backgroundColor: '#22C55E', borderColor: '#22C55E' },
  primaryText: { color: '#0B132B' },
  bleStatus: { color: '#2B4D3D' }
});
