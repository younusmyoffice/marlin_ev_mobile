import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Home from '@/screens/Home';
import Locate from '@/screens/Locate';
import Profile from '@/screens/Profile';
import Energy from '@/screens/Energy';
import BikeMode from '@/screens/BikeMode';
import CustomTabBar from '@/navigation/CustomTabBar';

export type TabsParamList = {
  Locate: undefined;
  Profile: undefined;
  Home: undefined;
  Energy: undefined;
  BikeMode: undefined;
};

const Tab = createBottomTabNavigator<TabsParamList>();

export default function MainTabs() {
  return (
    <Tab.Navigator screenOptions={{ headerShown: false }} tabBar={(props) => <CustomTabBar {...props} />}>
      <Tab.Screen name="Locate" component={Locate} />
      <Tab.Screen name="Profile" component={Profile} />
      <Tab.Screen name="Home" component={Home} />
      <Tab.Screen name="Energy" component={Energy} />
      <Tab.Screen name="BikeMode" component={BikeMode} options={{ title: 'Bike' }} />
      
    </Tab.Navigator>
  );
}
