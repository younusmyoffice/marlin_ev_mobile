import React from 'react';
import { View, Text, StyleSheet, Image, Pressable } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';

type Props = {
  title: string;
  subtitle?: string;
};

export default function HomeHeader({ title, subtitle }: Props) {
  return (
    <View style={styles.wrap}>
      <Image source={{ uri: 'https://placekitten.com/80/80' }} style={styles.avatar} />
      <View style={{ alignItems: 'center', flex: 1 }}>
        <Text style={styles.title}>{title}</Text>
        {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
      </View>
      <View style={styles.rightRow}>
        <Pressable style={styles.iconBtn} accessibilityLabel="Bluetooth">
          <Ionicons name="bluetooth" size={18} color="#1C7C3A" />
        </Pressable>
        <Pressable style={styles.iconBtn} accessibilityLabel="Notifications">
          <Ionicons name="notifications-outline" size={18} color="#1C7C3A" />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingTop: 66 },
  rightRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  avatar: { width: 34, height: 34, borderRadius: 20 },
  title: { color: '#0C3B2E', fontSize: 33, fontStyle:'italic', fontWeight: '800' },
  subtitle: { color: '#2E7D32', fontSize: 20, fontWeight: '700', letterSpacing: 1 },
  iconBtn: { padding: 8, borderRadius: 20, backgroundColor: '#E8F5E9' }
});
