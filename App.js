import React from 'react';
import { View, Text } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Navbar from './components/Navbar';
import Home from './components/Home';
import Profile from './components/Profile';

const Tab = createBottomTabNavigator();

function TabNavigator() {
  return (
    <Tab.Navigator screenOptions={{ headerShown: false }}>
      <Tab.Screen 
        name="Home" 
        component={Home} 
        options={{ tabBarLabel: 'หน้าแรก' }} 
      />
      <Tab.Screen 
        name="Profile" 
        component={Profile} 
        options={{ tabBarLabel: 'โปรไฟล์' }} 
      />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <View style={{ flex: 1 }}>
        <TabNavigator />
        <Navbar />
      </View>
    </NavigationContainer>
  );
}
