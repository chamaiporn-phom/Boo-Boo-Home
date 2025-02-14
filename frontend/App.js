import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import LoadScreen from './LoadScreen';
import MainScreen from './Main';
import ReservationScreen from './Reservation';
import CommunityScreen from './Community';
import ChatScreen from './Chat';
import EditProfileScreen from './EditProfile';
import ProfileScreen from './Profile';
import HistoryScreen from './History';
import LogoutScreen from './LogoutScreen';
const Stack = createStackNavigator();

const App = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Load">
        <Stack.Screen name="Load" 
         component={LoadScreen} 
         options={{ headerShown: false }} 
         />
        <Stack.Screen name="Main" 
         component={MainScreen}
         options={{ headerShown: false }}
         />

        <Stack.Screen name="Reservation" 
         component={ReservationScreen}
         options={{ headerShown: false }}
         />

        <Stack.Screen name="Community" 
          component={CommunityScreen}
          options={{ headerShown: false }}
          />
        <Stack.Screen name="Chat" 
          component={ChatScreen}
          options={{ headerShown: false }}
          />

        <Stack.Screen name="EditProfile" 
        component={EditProfileScreen}
        options={{ headerShown: false }}
        />

        <Stack.Screen name="Profile" 
        component={ProfileScreen}
        options={{ headerShown: false }}
        />

        <Stack.Screen name="History" 
        component={HistoryScreen}
        options={{ headerShown: false }}
        />

        <Stack.Screen name="LogoutScreen" 
        component={LogoutScreen}
        options={{ headerShown: false }}
        />
        
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default App;
