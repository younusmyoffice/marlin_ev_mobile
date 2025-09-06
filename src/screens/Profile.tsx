import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import HomeHeader from '@/components/home/HomeHeader';
import ListRow from '@/components/common/ListRow';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '@/navigation/AppNavigator';

type Props = NativeStackScreenProps<RootStackParamList, any>;

export default function Profile({ navigation }: Props) {
  return (
    <LinearGradient colors={["#EAF7EC", "#FFFFFF"]} style={{ flex: 1 }}>
      <HomeHeader title="Marlin" subtitle="HYBRID" />
      <View style={styles.avatarWrap}>
        <Image source={{ uri: 'https://images.unsplash.com/photo-1544723795-3fb6469f5b39?w=200&q=60' }} style={styles.avatar} />
        <Text style={styles.owner}>Owner Name</Text>
      </View>

      <View style={{ marginTop: 12 }} />
      <ListRow title="Account Information" onPress={() => navigation.navigate('AccountInfo')} />
      <ListRow title="Vehicle Information" onPress={() => navigation.navigate('VehicleInfo')} />
      <ListRow title="About" onPress={() => navigation.navigate('About')} />
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  avatarWrap: { alignItems: 'center', marginTop: 12 },
  avatar: { width: 110, height: 110, borderRadius: 55 },
  owner: { marginTop: 8, color: '#0C3B2E', fontWeight: '800' }
});
