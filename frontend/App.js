import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import LoadScreen from './screen/LoadScreen';
import MainScreen from './screen/Main';
import ReservationScreen from './screen/Reservation';
import CommunityScreen from './screen/Community';
import ChatScreen from './screen/Chat';
import EditProfileScreen from './screen/EditProfile';
import ProfileScreen from './screen/Profile';
import HistoryScreen from './screen/History';
import LogoutScreen from './screen/LogoutScreen';
import LoginScreen from './screen/LoginScreen';
import RegisterScreen from './screen/RegisterScreen';
import Addpet from './screen/Addpet';
import Mypet from './screen/Mypet'
import DetialHistoryScreen from './screen/DetialHistory';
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

        <Stack.Screen name="LoginScreen" 
        component={LoginScreen}
        options={{ headerShown: false }}
        />

        <Stack.Screen name="RegisterScreen" 
        component={RegisterScreen}
        options={{ headerShown: false }}
        />

        <Stack.Screen name="Addpet" 
        component={Addpet}
        options={{ headerShown: false }}
        />

        <Stack.Screen name="Mypet" 
        component={Mypet}
        options={{ headerShown: false }}
        />

        <Stack.Screen name="DetailHistory" 
        component={DetialHistoryScreen} 
        options={{ headerShown: false }} 
        />

      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default App;
