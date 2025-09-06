import React from 'react';
import { View, Text, TextInput, StyleSheet, ViewStyle, TextInputProps } from 'react-native';

type Props = {
  label: string;
  containerStyle?: ViewStyle;
} & TextInputProps;

export default function LabeledInput({ label, containerStyle, ...inputProps }: Props) {
  return (
    <View style={[styles.wrap, containerStyle]}> 
      <Text style={styles.label}>{label}</Text>
      <TextInput
        style={styles.input}
        placeholderTextColor="#9BAAA2"
        {...inputProps}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { marginHorizontal: 16, marginBottom: 14 },
  label: { color: '#2B4D3D', marginBottom: 6, fontWeight: '700' },
  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#D6E6DA',
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 14,
    color: '#0C3B2E'
  }
});

