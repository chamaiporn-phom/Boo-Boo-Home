<<<<<<< HEAD
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';

export default function App() {
  return (
    <View
      style={{
        flex : 1,
        justifyContent : 'center',
        alignItems : 'center',
      }}
    >
      <Text style={{fontSize : 40, fontWeight : 'bold'}}> BOO BOO HOME! </Text>

    </View>
=======
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Navbar from './components/Navbar';
import Home from './Home';
import Mypet from './Mypet';
import Notification from './Notification';
import Profile from './Profile';

const Tab = createBottomTabNavigator();

function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{ headerShown: false }}
      tabBar={(props) => <Navbar {...props} />}
    >
      <Tab.Screen 
        name="Home" 
        component={Home} 
        options={{ tabBarLabel: 'หน้าแรก' }} 
      />

      <Tab.Screen 
        name="MyPet" 
        component={Mypet} 
        options={{ tabBarLabel: 'สัตว์เลี้ยง' }} 
      />

      <Tab.Screen 
        name="Notification" 
        component={Notification} 
        options={{ tabBarLabel: 'แจ้งเตือน' }} 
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
      <TabNavigator />
    </NavigationContainer>
>>>>>>> frontend
  );
}