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
import AddpetMore from './screen/AddpetMore';
import Mypet from './screen/Mypet'
import DetialHistoryScreen from './screen/DetialHistory';
import Postscreen from './screen/Post';
import NotificationScreen from './screen/Notification';
import HomeScreen from './screen/Home';
import CommentScreen from './screen/comment';
import EditPet from './screen/EditPet';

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

        <Stack.Screen name="AddpetMore" 
        component={AddpetMore}
        options={{ headerShown: false }}
        />

        <Stack.Screen name="MyPet" 
        component={Mypet}
        options={{ headerShown: false }}
        />

        <Stack.Screen name="DetailHistory" 
        component={DetialHistoryScreen} 
        options={{ headerShown: false }} 
        />

        <Stack.Screen name="Post" 
        component={Postscreen} 
        options={{ headerShown: false }} 
        />

        <Stack.Screen name="Notification" 
        component={NotificationScreen} 
        options={{ headerShown: false }} />

        <Stack.Screen name="Home" 
        component={HomeScreen} 
        options={{ headerShown: false }} />

        <Stack.Screen name="Comment" 
        component={CommentScreen} 
        options={{ headerShown: false }} />

        <Stack.Screen name="EditPet" 
        component={EditPet} 
        options={{ headerShown: false }} />

      </Stack.Navigator>

    </NavigationContainer>
  );
}

export default App;
