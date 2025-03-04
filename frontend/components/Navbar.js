import React from 'react';
import { View, Image, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import styles from '../styles/navbarStyles';

const BottomNavbar = () => {
  const navigation = useNavigation();

  return (
    <View style={styles.navbarContainer}>
      <View style={styles.iconContainer}>
        <TouchableOpacity onPress={() => navigation.navigate('Home')}>  {/* ใช้ navigate ที่นี่ */}
            <Image 
              style={styles.iconImage} 
              source={require('./../assets/home.png')} 
            />
        </TouchableOpacity>  
      </View>

      <View style={styles.iconContainer}>
        <TouchableOpacity onPress={() => navigation.navigate('MyPet')}>  {/* ใช้ navigate ที่นี่ */}
            <Image 
              style={styles.iconImage} 
              source={require('./../assets/mypet.png')}
            />
          </TouchableOpacity>  
      </View>

      <View style={styles.iconContainer}>
        <TouchableOpacity onPress={() => navigation.navigate('Notification')}>  {/* ใช้ navigate ที่นี่ */}
            <Image 
              style={styles.iconImage} 
              source={require('./../assets/notification.png')}
            />
          </TouchableOpacity> 
      </View>

      <View style={styles.iconContainer}>
        <TouchableOpacity onPress={() => navigation.navigate('Profile')}>  {/* ใช้ navigate ที่นี่ */}
            <Image 
              style={styles.iconImage} 
              source={require('./../assets/profile.png')}
            />
          </TouchableOpacity>
      </View>
    </View>
  );
};

export default BottomNavbar;