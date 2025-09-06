import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import SignIn from '@/screens/SignIn';
import MainTabs from '@/navigation/MainTabs';
import BikeMode from '@/screens/BikeMode';
import MapFull from '@/screens/MapFull';
import AccountInfo from '@/screens/AccountInfo';
import VehicleInfo from '@/screens/VehicleInfo';
import About from '@/screens/About';

export type RootStackParamList = {
  SignIn: undefined;
  Main: undefined;
  BikeMode: undefined;
  AccountInfo: undefined;
  VehicleInfo: undefined;
  About: undefined;
  MapFull: { latitude: number; longitude: number; title?: string };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function AppNavigator() {
  return (
    <Stack.Navigator initialRouteName="SignIn" screenOptions={{ headerShown: false }}>
      <Stack.Screen name="SignIn" component={SignIn} />
      <Stack.Screen name="Main" component={MainTabs} />
      <Stack.Screen name="BikeMode" component={BikeMode} />
      <Stack.Screen name="AccountInfo" component={AccountInfo} />
      <Stack.Screen name="VehicleInfo" component={VehicleInfo} />
      <Stack.Screen name="About" component={About} />
      <Stack.Screen name="MapFull" component={MapFull} />
    </Stack.Navigator>
  );
}
