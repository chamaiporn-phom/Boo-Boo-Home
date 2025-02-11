import React from 'react';
import { View, Image, Text } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import styles from '../styles/headerStyles';

export default function Header() {
  const navigation = useNavigation();
  const route = useRoute();

  if (route.name === 'Home') {
    return null;
  }

  const titles = {
    Profile: 'โปรไฟล์ของฉัน',
    History: 'ประวัติการจอง',
    MyPet: 'สุนัขของฉัน',
    MyPet_Detail: 'ข้อมูลสุนัข',
    Notification: 'การแจ้งเตือน',
    Reservation: 'การจองบริการ',
    Chat: 'ติดต่อเรา'
  };

  return (
    <View style={styles.navbarContainer}>
      <View style={styles.iconContainer}>
        <Image 
          style={styles.iconImage} 
          source={require('./../assets/back.png')} 
        />
      </View>

      <View style={styles.banner}>
        <Text style={styles.text}>{titles[route.name] || 'BooBoo App'}</Text>      
      </View>

      <View style={styles.iconContainer}>
        <Image
          style={styles.iconImage_logo}
          source={require('./../assets/booboo_logo.png')}
        />
      </View>
    </View>
  );
}