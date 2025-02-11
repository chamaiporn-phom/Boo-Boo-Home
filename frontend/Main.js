import React from 'react';
import { View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Navbar from './components/Navbar';
import HomeScreen from './Home';
import MypetScreen from './Mypet';
import NotificationScreen from './Notification';
import ProfileScreen from './Profile';
import Header from './components/Header';
import { styles } from './styles/mainStyles';

const Tab = createBottomTabNavigator();

const screens = [
  { name: 'Home', component: HomeScreen },
  { name: 'MyPet', component: MypetScreen },
  { name: 'Notification', component: NotificationScreen },
  { name: 'Profile', component: ProfileScreen },
];

export default function Main() {
  return (
    <SafeAreaProvider>
      <Tab.Navigator
        tabBar={(props) => <Navbar {...props} />}
      >
        {screens.map((screen) => (
          <Tab.Screen
            key={screen.name}
            name={screen.name}
            options={{ headerShown: false }}
          >
            {() => (
              <View style={styles.container}>
                <Header />
                <screen.component />
              </View>
            )}
          </Tab.Screen>
        ))}
      </Tab.Navigator>
    </SafeAreaProvider>
  );
}
