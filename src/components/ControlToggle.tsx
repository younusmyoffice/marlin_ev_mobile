import React from 'react';
import { View, Text, StyleSheet, Switch } from 'react-native';
import { colors, spacing, typography } from '@/theme';

type Props = {
  label: string;
  value: boolean;
  onChange: (next: boolean) => void;
};

export default function ControlToggle({ label, value, onChange }: Props) {
  return (
    <View style={styles.row}> 
      <Text style={styles.label}>{label}</Text>
      <Switch value={value} onValueChange={onChange} trackColor={{ true: colors.primary }} />
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: 12,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.md
  },
  label: { color: colors.text, ...typography.subtitle }
});

