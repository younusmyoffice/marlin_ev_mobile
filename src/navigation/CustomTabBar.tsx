import React from 'react';
import { View, Text, Pressable, StyleSheet, Platform } from 'react-native';
import type { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import Ionicons from '@expo/vector-icons/Ionicons';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';

const GREEN = '#22C55E';
const DARK = '#0C3B2E';

const iconFor = (name: string, focused: boolean) => {
  const size = name === 'Home' ? 26 : 22;
  switch (name) {
    case 'Locate':
      return <Ionicons name={focused ? 'locate' : 'locate-outline'} size={size} color={focused ? GREEN : '#7A8B86'} />;
    case 'Profile':
      return <Ionicons name={focused ? 'person' : 'person-outline'} size={size} color={focused ? GREEN : '#7A8B86'} />;
    case 'Home':
      return <Ionicons name={focused ? 'home' : 'home-outline'} size={26} color={focused ? DARK : DARK} />;
    case 'Energy':
      return <Ionicons name={focused ? 'flash' : 'flash-outline'} size={size} color={focused ? GREEN : '#7A8B86'} />;
    case 'BikeMode':
      return <MaterialCommunityIcons name={focused ? 'motorbike' : 'motorbike'} size={size} color={focused ? GREEN : '#7A8B86'} />;
    default:
      return null;
  }
};

export default function CustomTabBar({ state, descriptors, navigation }: BottomTabBarProps) {
  const centerIndex = state.routes.findIndex(r => r.name === 'Home');
  return (
    <View style={styles.wrap}>
      <View style={styles.bar}>
        {state.routes.map((route, index) => {
          const { options } = descriptors[route.key];
          const label =
            options.tabBarLabel !== undefined
              ? options.tabBarLabel
              : options.title !== undefined
              ? options.title
              : route.name;
          const isFocused = state.index === index;

          const onPress = () => {
            const event = navigation.emit({ type: 'tabPress', target: route.key, canPreventDefault: true });
            if (!isFocused && !event.defaultPrevented) {
              navigation.navigate(route.name as never);
            }
          };

          const onLongPress = () => {
            navigation.emit({ type: 'tabLongPress', target: route.key });
          };

          const isCenter = index === centerIndex;
          if (isCenter) {
            return (
              <View key={route.key} style={styles.centerSlot}>
                <Pressable accessibilityRole="button" accessibilityState={isFocused ? { selected: true } : {}}
                  onPress={onPress} onLongPress={onLongPress} style={styles.centerButton}>
                  {iconFor('Home', isFocused)}
                </Pressable>
              </View>
            );
          }

          return (
            <Pressable key={route.key} onPress={onPress} onLongPress={onLongPress} style={styles.item}>
              {iconFor(route.name, isFocused)}
              <Text style={[styles.label, isFocused && styles.labelActive]}>{String(label)}</Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { backgroundColor: '#FFFFFF', position: 'relative' },
  bar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: Platform.select({ ios: 20, android: 12 })
  },
  item: { alignItems: 'center', justifyContent: 'center', gap: 2, flex: 1 },
  label: { fontSize: 11, color: '#7A8B86' },
  labelActive: { color: GREEN, fontWeight: '700' },
  centerSlot: { width: 80, alignItems: 'center' },
  centerButton: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: GREEN,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: GREEN,
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 6
  }
});
