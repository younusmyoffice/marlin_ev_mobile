import React from 'react';
import { Pressable, View, Text, StyleSheet, ViewStyle } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';

type Props = {
  title: string;
  onPress?: () => void;
  style?: ViewStyle;
};

export default function ListRow({ title, onPress, style }: Props) {
  return (
    <Pressable onPress={onPress} style={[styles.row, style]}> 
      <Text style={styles.title}>{title}</Text>
      <Ionicons name="chevron-forward" size={18} color="#1C7C3A" />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    height: 54,
    paddingHorizontal: 16,
    backgroundColor: '#FFFFFF',
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: '#DCE7E0',
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#DCE7E0',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between'
  },
  title: { color: '#0C3B2E', fontWeight: '800' }
});

