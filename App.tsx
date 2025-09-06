import 'react-native-gesture-handler';
import React from 'react';
import { SafeAreaView, useColorScheme } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer, DefaultTheme, Theme } from '@react-navigation/native';
import AppNavigator from '@/navigation/AppNavigator';

const AppTheme: Theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: '#0B132B',
    card: '#1C2541',
    text: '#FFFFFF',
    primary: '#5BC0BE',
    border: '#3A506B'
  }
};

export default function App() {
  const scheme = useColorScheme();
  return (
    <NavigationContainer theme={AppTheme}>
      <StatusBar style={scheme === 'dark' ? 'light' : 'light'} />
      <SafeAreaView style={{ flex: 1 }}>
        <AppNavigator />
      </SafeAreaView>
    </NavigationContainer>
  );
}
