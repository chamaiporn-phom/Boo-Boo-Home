import React from 'react';
import { View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import BottomNavbar from './components/Navbar';
import Header from './components/Header';
import HomeScreen from './Home';
import MypetScreen from './Mypet';
import NotificationScreen from './Notification';
import ProfileScreen from './Profile';
import { styles } from './styles/appStyles';

const Tab = createBottomTabNavigator();

const screens = [
  { name: 'Home', component: HomeScreen },
  { name: 'MyPet', component: MypetScreen },
  { name: 'Notification', component: NotificationScreen },
  { name: 'Profile', component: ProfileScreen },
];

export default function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <Tab.Navigator
          tabBar={(props) => <BottomNavbar {...props} />}
        >
          {screens.map((screen) => (
            <Tab.Screen
              key={screen.name}
              name={screen.name}
              component={() => (
                <View style={styles.container}>
                  <Header />
                  <screen.component />
                </View>
              )}
              options={{ headerShown: false }}
            />
          ))}
        </Tab.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
