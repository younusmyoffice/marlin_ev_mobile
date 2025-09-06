import React, { useState } from 'react';
import { ScrollView, View, Text, StyleSheet, Image } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import HomeHeader from '@/components/home/HomeHeader';
import LabeledInput from '@/components/common/LabeledInput';

export default function AccountInfo() {
  const [name, setName] = useState('');
  const [userId, setUserId] = useState('');
  const [email, setEmail] = useState('');

  return (
    <LinearGradient colors={["#EAF7EC", "#FFFFFF"]} style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={{ paddingBottom: 24 }}>
        <HomeHeader title="Marlin" subtitle="HYBRID" />
        <View style={styles.avatarWrap}>
          <Image source={{ uri: 'https://images.unsplash.com/photo-1544723795-3fb6469f5b39?w=200&q=60' }} style={styles.avatar} />
          <Text style={styles.owner}>Owner Name</Text>
        </View>

        <Text style={styles.sectionTitle}>Account Information</Text>

        <LabeledInput
          label="User Name"
          placeholder="e.g. John Doe"
          value={name}
          onChangeText={setName}
          autoCapitalize="words"
        />
        <LabeledInput
          label="User ID"
          placeholder="e.g Johndoe17"
          value={userId}
          onChangeText={setUserId}
          autoCapitalize="none"
        />
        <LabeledInput
          label="Gmail ID"
          placeholder="Johndoe17@gmail.com"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  avatarWrap: { alignItems: 'center', marginTop: 12 },
  avatar: { width: 110, height: 110, borderRadius: 55 },
  owner: { marginTop: 8, color: '#0C3B2E', fontWeight: '800' },
  sectionTitle: { textAlign: 'center', color: '#0C3B2E', fontWeight: '800', fontSize: 18, marginTop: 18, marginBottom: 10 }
});
