import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import BottomNavbar from './components/Navbar';
import Header from './components/Header';
import HomeScreen from './Home';
import MypetScreen from './Mypet';
import NotificationScreen from './Notification';
import ProfileScreen from './Profile';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <Tab.Navigator
          tabBar={(props) => <BottomNavbar {...props} />}
        >
          <Tab.Screen name="Home"
            component={HomeScreen} 
            options={{ headerShown: false }}
            />
          <Tab.Screen name="MyPet"
            component={MypetScreen} 
            options={{ headerShown: false }}
            />
          <Tab.Screen name="Notification"
            component={NotificationScreen}
            options={{ headerShown: false }}
            />
          <Tab.Screen name="Profile"
            component={ProfileScreen}
            options={{ headerShown: false }}
            />
        </Tab.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}