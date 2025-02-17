import React, { useState, useEffect } from 'react';
import { useNavigation, useRoute } from '@react-navigation/native';
import { View, TouchableOpacity, Image, Alert, ActivityIndicator } from 'react-native';
import axios from 'axios';
import styles from '../styles/EditprofileStyles';
import ProfileButton from '../components/ProfileButton';
import ProfileImage from '../components/ProfileImage';
import ProfileText from '../components/ProfileText';
import Header from '../components/Header';
import Navbar from '../components/Navbar';

const ProfileScreen = () => {
  const navigation = useNavigation();
  const route = useRoute();

  // เก็บข้อมูลผู้ใช้
  const [userData, setUserData] = useState({
    user_id: 0,
    username: "",
    phone_number: "",
    sex: "",
    user_img: "",
  });

  const [loading, setLoading] = useState(true);

  // ฟังก์ชันดึงข้อมูลผู้ใช้จาก API
  const fetchData = async () => {
    try {
      const response = await axios.get('http://10.0.2.2:3000/api/getCurrentUser');
      console.log('Response Data:', response.data);

     
      setUserData({
        user_id: response.data.user_id,
        username: response.data.username,
        phone_number: response.data.phone_number,
        sex: response.data.sex,
        user_img: response.data.user_img, // ใช้ URL ที่สมบูรณ์
      });

      setLoading(false);
    } catch (error) {
      console.error('Error fetching user data:', error);
      Alert.alert('Error', 'Failed to load user data.');
      setLoading(false);
    }
  };

  // ดึงข้อมูลเมื่อหน้าโหลด
  useEffect(() => {
    console.log('Fetching data...');
    fetchData();
  }, []);

  // อัปเดตข้อมูลเมื่อกลับมาจากหน้าแก้ไข
  useEffect(() => {
    if (route.params?.updatedData) {
      setUserData(route.params.updatedData);
    }
  }, [route.params?.updatedData]);

  // ฟังก์ชันออกจากระบบ
  const handleLogoutPress = async () => {
    try {
      const response = await axios.post('http://10.0.2.2:3000/api/logout');

      if (response.status === 200 && response.data.message === "Logout Successful!") {
        Alert.alert('✅ Success', response.data.message);

        // รีเซ็ตหน้าไปยังหน้า LogoutScreen
        setTimeout(() => {
          navigation.reset({
            index: 0,
            routes: [{ name: 'LogoutScreen' }],
          });
        }, 1000);
      } else {
        Alert.alert('❌ Failed', response.data.error || "Logout failed. Please try again.");
      }
    } catch (error) {
      Alert.alert('Error', error.response?.data?.error || "Failed to connect to server");
      console.error(error);
    }
  };

  return (
    <View style={styles.container}>
      <Header />
      {loading ? (
        <ActivityIndicator size="large" color="#0000ff" style={{ marginTop: 20 }} />
      ) : (
        <View style={styles.boxProfile}>
          <TouchableOpacity 
            style={styles.editIconContainer} 
            onPress={() => navigation.navigate('EditProfile', { user_id: userData.user_id })}
          >
            <Image 
              source={{ uri: 'https://img5.pic.in.th/file/secure-sv1/flowbite_edit-solid.png' }} 
              style={styles.editIcon} 
            />
          </TouchableOpacity>

          {/* แสดงรูปโปรไฟล์จาก API หรือใช้รูปสำรอง */}
          <ProfileImage imageUri={userData.user_img || 'https://img5.pic.in.th/file/secure-sv1/flowbite_edit-solid.png'} />


          <View style={styles.ProfileText}>
            <ProfileText label="ชื่อผู้ใช้ " value={userData.username} />
          </View>
          <View style={styles.ProfileText}>
            <ProfileText label="เพศ " value={userData.sex} />
          </View>
          <View style={styles.ProfileText}>
            <ProfileText label="เบอร์โทรศัพท์ " value={userData.phone_number} />
          </View>
        </View>
      )}

      <View style={styles.buttonContainer}>
        <ProfileButton 
          title="ประวัติการจอง" 
          onPress={() => navigation.navigate('History', { user_id: userData.user_id })}
          style={styles.primaryButton} 
          textStyle={styles.primaryButtonText} 
        />
        <ProfileButton 
          title="LOG OUT" 
          onPress={handleLogoutPress} 
          style={styles.secondaryButton} 
          textStyle={styles.secondaryButtonText} 
        />
      </View>

      <Navbar /> 
    </View>
  );
};

export default ProfileScreen;
