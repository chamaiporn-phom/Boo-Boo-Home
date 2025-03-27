import React, { useEffect, useState } from 'react';
import { View, Image, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { ModalNoLogin } from '../components/ModalInfo';
import axios from 'axios';
import styles from '../styles/navbarStyles';

const BottomNavbar = () => {
  const navigation = useNavigation();
  const [modalVisibleSecond, setModalVisibleSecond] = useState(false);

  const handleButtonPress = () => {
      console.log("Pass");
      axios.get('http://10.0.2.2:3000/api/getCurrentUser')
      .then(response => {
        //console.log("User data", response.data);
        navigation.navigate(screen)
      })
      .catch(error => {
        //console.error("Error User data", error);
        setModalVisibleSecond(true);
      });
  }

  return (
    <View style={styles.navbarContainer}>
      <View style={styles.iconContainer}>
        <TouchableOpacity onPress={() => navigation.navigate('Home')}>
            <Image 
              style={styles.iconImage} 
              source={require('./../assets/home.png')} 
            />
        </TouchableOpacity>  
      </View>

      <View style={styles.iconContainer}>
        <TouchableOpacity onPress={() => handleButtonPress()}>
            <Image 
              style={styles.iconImage} 
              source={require('./../assets/mypet.png')}
            />
          </TouchableOpacity>  
      </View>

      <View style={styles.iconContainer}>
        <TouchableOpacity onPress={() => navigation.navigate('Notification')}>
            <Image 
              style={styles.iconImage} 
              source={require('./../assets/noti1.png')}
            />
          </TouchableOpacity> 
      </View>

      <View style={styles.iconContainer}>
        <TouchableOpacity onPress={() => navigation.navigate('Profile')}>
            <Image 
              style={styles.iconImage} 
              source={require('./../assets/profile.png')}
            />
          </TouchableOpacity>
      </View>

      <ModalNoLogin
        visible={modalVisibleSecond} 
        onClose={() => setModalVisibleSecond(false)} 
        onConfirm={() => {
          insertReservationInfo();
          setModalVisibleSecond(false);
        }} 
      />

    </View>
  );
};

export default BottomNavbar;