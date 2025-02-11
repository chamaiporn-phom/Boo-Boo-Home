import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import LoadScreen from './LoadScreen';
import MainScreen from './Main';
import ReservationScreen from './Reservation';
import CommunityScreen from './Community';
import ChatScreen from './Chat';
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
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default App;
