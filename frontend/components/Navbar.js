import React from 'react';
import { View, Image, TouchableOpacity } from 'react-native';
<<<<<<< HEAD
import { useNavigation } from '@react-navigation/native';
import styles from '../styles/navbarStyles';

const BottomNavbar = () => {
  const navigation = useNavigation();

  return (
    <View style={styles.navbarContainer}>
      <View style={styles.iconContainer}>
        <Image 
          style={styles.iconImage} 
          source={require('./../assets/home.png')} 
          onTouchEnd={() => navigation.navigate('Home')}
        />
      </View>

      <View style={styles.iconContainer}>
        <Image 
          style={styles.iconImage} 
          source={require('./../assets/mypet.png')}
          onTouchEnd={() => navigation.navigate('MyPet')}
        />
      </View>

      <View style={styles.iconContainer}>
        <Image 
          style={styles.iconImage} 
          source={require('./../assets/notification.png')}
          onTouchEnd={() => navigation.navigate('Notification')}
        />
      </View>

      <View style={styles.iconContainer}>
        <Image 
          style={styles.iconImage} 
          source={require('./../assets/profile.png')} 
          onTouchEnd={() => navigation.navigate('Profile')}
        />
      </View>
=======
import { useNavigation, getFocusedRouteNameFromRoute } from '@react-navigation/native';
import styles from '../styles/navbarStyles';

const BottomNavbar = ({ state }) => {
  const navigation = useNavigation();
  
  const currentRoute = state.routes[state.index].name;

  return (
    <View style={styles.navbarContainer}>
      <TouchableOpacity 
        style={styles.iconContainer} 
        onPress={() => navigation.navigate('Home')}
      >
        <Image 
          style={styles.iconImage} 
          source={currentRoute === 'Home' 
            ? require('./../assets/home_active.png') 
            : require('./../assets/home.png')}
        />
      </TouchableOpacity>

      <TouchableOpacity 
        style={styles.iconContainer} 
        onPress={() => navigation.navigate('MyPet')}
      >
        <Image 
          style={styles.iconImage} 
          source={currentRoute === 'MyPet' 
            ? require('./../assets/mypet_active.png') 
            : require('./../assets/mypet.png')}
        />
      </TouchableOpacity>

      <TouchableOpacity 
        style={styles.iconContainer} 
        onPress={() => navigation.navigate('Notification')}
      >
        <Image 
          style={styles.iconImage} 
          source={currentRoute === 'Notification' 
            ? require('./../assets/notification_active.png') 
            : require('./../assets/notification.png')}
        />
      </TouchableOpacity>

      <TouchableOpacity 
        style={styles.iconContainer} 
        onPress={() => navigation.navigate('Profile')}
      >
        <Image 
          style={styles.iconImage} 
          source={currentRoute === 'Profile' 
            ? require('./../assets/profile_active.png') 
            : require('./../assets/profile.png')}
        />
      </TouchableOpacity>
>>>>>>> frontend
    </View>
  );
};

export default BottomNavbar;