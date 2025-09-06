import React, { useState } from 'react';
import { ScrollView, View, Text, StyleSheet, Image, Pressable } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import HomeHeader from '@/components/home/HomeHeader';
import LabeledInput from '@/components/common/LabeledInput';

export default function VehicleInfo() {
  const [reg, setReg] = useState('');
  const [chassis, setChassis] = useState('');
  const [owner, setOwner] = useState('John Doe');

  return (
    <LinearGradient colors={["#EAF7EC", "#FFFFFF"]} style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={{ paddingBottom: 24 }}>
        <HomeHeader title="Marlin" subtitle="HYBRID" />
        <View style={styles.avatarWrap}>
          <Image source={{ uri: 'https://images.unsplash.com/photo-1544723795-3fb6469f5b39?w=200&q=60' }} style={styles.avatar} />
          <Text style={styles.owner}>Owner Name</Text>
        </View>

        <Text style={styles.sectionTitle}>Vehicle Information</Text>

        <LabeledInput
          label="Vehicle Registration Number"
          placeholder="e.g."
          value={reg}
          onChangeText={setReg}
          autoCapitalize="characters"
        />
        <LabeledInput
          label="Vehicle Chassis Number"
          placeholder="e.g"
          value={chassis}
          onChangeText={setChassis}
          autoCapitalize="characters"
        />
        <LabeledInput
          label="Vehicle Owner Name"
          placeholder="John Doe"
          value={owner}
          onChangeText={setOwner}
          autoCapitalize="words"
        />

        <View style={{ marginTop: 6 }} />
        <Text style={styles.subLabel}>Add Vehicle Documents</Text>
        <Pressable style={styles.browse} onPress={() => { /* could hook DocumentPicker here */ }}>
          <Text style={styles.browseText}>Browse File</Text>
        </Pressable>
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  avatarWrap: { alignItems: 'center', marginTop: 12 },
  avatar: { width: 110, height: 110, borderRadius: 55 },
  owner: { marginTop: 8, color: '#0C3B2E', fontWeight: '800' },
  sectionTitle: { textAlign: 'center', color: '#0C3B2E', fontWeight: '800', fontSize: 18, marginTop: 18, marginBottom: 10 },
  subLabel: { marginHorizontal: 16, color: '#2B4D3D', fontWeight: '700', marginBottom: 6 },
  browse: { marginHorizontal: 16, borderWidth: 1, borderStyle: 'dashed', borderColor: '#BFD7C9', borderRadius: 12, height: 48, alignItems: 'center', justifyContent: 'center', backgroundColor: '#EAF3EE' },
  browseText: { color: '#2B4D3D', fontWeight: '800' }
});
