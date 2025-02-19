import React from 'react';
import { View, Image, TouchableOpacity } from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import styles from '../styles/navbarStyles';

const BottomNavbar = ({ navigation }) => {
  const route = useRoute();
  const currentRoute = route.name;

  if (route.name === 'Home') {
    return (
      <View style={styles.navbarContainer}>
        <View style={styles.iconContainer}>
          <Image
            style={styles.iconImage_logo}
            source={require('./../assets/booboo_logo.png')}
          />
        </View>
      </View>
    );
  }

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
    </View>
  );
};

export default BottomNavbar;