import React, { useState, useEffect } from 'react';
import { useNavigation, useRoute } from '@react-navigation/native';
import { View, TouchableOpacity, Image } from 'react-native';
import styles from './styles/EditprofileStyles';
import ProfileButton from './components/ProfileButton';
import ProfileImage from './components/ProfileImage';
import ProfileText from './components/ProfileText';
import Header from './components/Header';
import Navbar from './components/Navbar';

const ProfileScreen = () => {
  const navigation = useNavigation();
  const route = useRoute();

  // เก็บข้อมูลผู้ใช้
  const [userData, setUserData] = useState({
    username: "John Doe",
    gender: "Male",
    phone: "1234567890",
  });

  // อัปเดตข้อมูลเมื่อกลับมาจากหน้าแก้ไข
  useEffect(() => {
    if (route.params?.updatedData) {
      setUserData(route.params.updatedData);
    }
  }, [route.params?.updatedData]);

  return (
    <View style={styles.container}>
      <Header />
      <View style={styles.boxProfile}>
        <TouchableOpacity 
          style={styles.editIconContainer} 
          onPress={() => navigation.navigate('EditProfile', { userData })}
        >
          <Image 
            source={{ uri: 'https://img5.pic.in.th/file/secure-sv1/flowbite_edit-solid.png' }} 
            style={styles.editIcon} 
          />
        </TouchableOpacity>

        <ProfileImage />
        <View style={{ alignItems: 'center'}}>
            <ProfileText label="ชื่อผู้ใช้ " value={userData.username} />
        </View>
        <View style={{ alignItems: 'center' }}>
            <ProfileText label="เพศ " value={userData.gender} />
        </View>
        <View style={{ alignItems: 'center' }}>
            <ProfileText label="เบอร์โทรศัพท์ " value={userData.phone} />
        </View>
        
    </View>

      <View style={styles.buttonContainer}>
        <ProfileButton 
          title="ประวัติการจอง" 
          onPress={() => navigation.navigate('History')} 
          style={styles.primaryButton} 
          textStyle={styles.primaryButtonText} 
        />
        <ProfileButton 
          title="LOG OUT" 
          onPress={() => navigation.navigate('LogoutScreen')} 
          style={styles.secondaryButton} 
          textStyle={styles.secondaryButtonText} 
        />
      </View>

      <Navbar /> 
    </View>
  );
};

export default ProfileScreen;
