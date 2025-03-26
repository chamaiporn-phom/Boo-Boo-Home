import React from 'react';
import { View, Image, Text, TouchableOpacity } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import styles from '../styles/headerStyles';
import Postscreen from '../screen/Post';
import DetailHistoryScreen from '../screen/DetialHistory';
import EditPet from '../screen/EditPet';

export default function Header() {
  const navigation = useNavigation();
  const route = useRoute();

  if (route.name === 'Home') {
    return (
      <View style={styles.headerContainer}>
        <View style={styles.iconContainer}>
          <Image
            style={styles.iconImage_logo}
            source={require('./../assets/booboo_logo.png')}
          />
        </View>
      </View>
    );
  }

  const titles = {
    Profile: 'โปรไฟล์ของฉัน',
    History: 'ประวัติการจอง',
    MyPet: 'สุนัขของฉัน',
    MyPet_Detail: 'ข้อมูลสุนัข',
    Notification: 'การแจ้งเตือน',
    Reservation: 'การจองบริการ',
    Chat: 'ติดต่อเรา',
    Community: 'ชุมชนคนรักสัตว์',
    EditProfile: 'แก้ไขข้อมูล',
    LogoutScreen : 'โปรไฟล์ของฉัน',
    Addpet:'เพิ่มข้อมูลสัตว์เลี้ยง',
    AddpetMore:'เพิ่มข้อมูลสัตว์เลี้ยง',
    Notification : 'การแจ้งเตือน',
    Post : 'สร้างโพสต์',
    History : 'ประวัติการจอง',
    DetailHistory : 'ประวัติการจอง',
    Comment : 'โพสต์ของ',
    EditPet : 'แก้ไขข้อมูลสัตว์เลี้ยง'
  };



  console.log(route.name);
  return (
    <View style={styles.headerContainer}>
      <TouchableOpacity onPress={() => navigation.goBack()} style={styles.iconContainer}>
        <Image
          style={styles.iconImage}
          source={require('./../assets/back.png')}
        />
      </TouchableOpacity>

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
