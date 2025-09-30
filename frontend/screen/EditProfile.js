import React, { useState, useEffect } from 'react';
import { View, Text, ActivityIndicator, TouchableOpacity, Alert } from 'react-native';
import axios from 'axios';
import { useNavigation } from '@react-navigation/native';
import styles from '../styles/EditprofileStyles';
import Header from '../components/Header';
import Navbar from '../components/Navbar';
import ProfileInput from '../components/ProfileInput';
import ProfileImage from '../components/ProfileImage'; // นำเข้า ProfileImage

const EditProfileScreen = () => {
  const navigation = useNavigation();
  
  const [userData, setUserData] = useState(null); // เริ่มต้นเป็น null
  const [editUsername, setEditUsername] = useState('');
  const [editGender, setEditGender] = useState('');
  const [editPhone, setEditPhone] = useState('');
  const [loading, setLoading] = useState(true); // สำหรับแสดง loading ระหว่างดึงข้อมูล

  // ฟังก์ชันดึงข้อมูลโปรไฟล์
  const fetchUserData = async () => {
    try {
      const response = await fetch('http://10.0.2.2:3000/api/getCurrentUser', {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });
      const data = await response.json();
      setUserData(data); // ตั้งค่าข้อมูลผู้ใช้
      setEditUsername(data.username);
      setEditGender(data.sex);
      setEditPhone(data.phone_number);
      setLoading(false); // ข้อมูลโหลดเสร็จแล้ว
    } catch (error) {
      console.error('Error fetching user data:', error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUserData(); // ดึงข้อมูลเมื่อคอมโพเนนต์เริ่มต้น
  }, []);

  // ฟังก์ชันเพื่ออัพเดตข้อมูลผู้ใช้ (เปลี่ยนชื่อ)
  const handleChangeUsername = async () => {
    const updatedData = {
      username: editUsername, // เปลี่ยนแค่ชื่อผู้ใช้
      phone_number: editPhone,
      sex: editGender,
    };

    try {
      const response = await axios.put('http://10.0.2.2:3000/api/updateUserInfo', updatedData, {
        headers: {
          'Content-Type': 'application/json',
        },
      });
      console.log('User data updated successfully:', response.data);
      alert('ข้อมูลโปรไฟล์ได้รับการอัพเดตแล้ว');
    } catch (error) {
      console.error('Error updating user data:', error.response ? error.response.data : error.message);
      alert('เกิดข้อผิดพลาดในการอัพเดตข้อมูล');
    }
  };

  // ฟังก์ชันเพื่ออัพเดตข้อมูลผู้ใช้ (เปลี่ยนเพศและเบอร์โทรศัพท์)
  const handleChangeGenderAndPhone = async () => {
    const updatedData = {
      phone_number: editPhone, // เปลี่ยนแค่เบอร์โทรศัพท์
      sex: editGender, // เปลี่ยนแค่เพศ
    };

    try {
      const response = await axios.put('http://10.0.2.2:3000/api/updateUserInfo', updatedData, {
        headers: {
          'Content-Type': 'application/json',
        },
      });
      console.log('User data updated successfully:', response.data);
      alert('ข้อมูลโปรไฟล์ได้รับการอัพเดตแล้ว');
    } catch (error) {
      console.error('Error updating user data:', error.response ? error.response.data : error.message);
      alert('เกิดข้อผิดพลาดในการอัพเดตข้อมูล');
    }
  };

  const handleSave = async () => {
    const updatedData = {};
  
    // ตรวจสอบว่าเปลี่ยนชื่อหรือไม่
    if (editUsername !== userData?.username) {
      updatedData.username = editUsername; // ถ้าเปลี่ยนชื่อจะส่งไป
    }
  
    // ตรวจสอบว่าเปลี่ยนเพศหรือเบอร์โทรศัพท์หรือไม่
    if (editGender !== userData?.sex || editPhone !== userData?.phone_number) {
      updatedData.phone_number = editPhone;
      updatedData.sex = editGender; // ถ้าเปลี่ยนเพศหรือเบอร์โทรศัพท์จะส่งไป
    }
  
    if (Object.keys(updatedData).length > 0) {
      try {
        const response = await axios.put('http://10.0.2.2:3000/api/updateUserInfo', updatedData, {
          headers: {
            'Content-Type': 'application/json',
          },
        });
        console.log('User data updated successfully:', response.data);
  
        // แสดง Alert และหลังจากนั้น 1 วินาที จะไปที่หน้า Profile โดยไม่ต้องกด OK
        Alert.alert('ข้อมูลโปรไฟล์ได้รับการอัพเดตแล้ว', '', [
          {
            text: 'OK', // ปุ่ม OK ใช้เป็นแค่รูปแบบเพื่อแสดง Alert เท่านั้น
            onPress: () => {}, // ไม่มีการทำอะไรเมื่อกด OK
          },
        ]);
  
        // หน่วงเวลา 1 วินาที แล้วไปที่หน้า Profile
        setTimeout(() => {
          navigation.navigate('Profile'); // นำทางไปที่หน้า Profile
        }, 1000); // หน่วงเวลา 1 วินาที
  
      } catch (error) {
        console.error('Error updating user data:', error.response ? error.response.data : error.message);
        alert('เกิดข้อผิดพลาดในการอัพเดตข้อมูล');
      }
    } else {
      alert('ไม่พบการเปลี่ยนแปลงข้อมูล');
    }
  };

  if (loading) {
    return (
      <View style={styles.container}>
        <Header />
        <Navbar />
        <ActivityIndicator size="large" color="#0000ff" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Header />
      <Navbar />
      <View style={styles.box}>
        {/* ใช้ ProfileImage เพื่อแสดงภาพผู้ใช้ */}
        <ProfileImage imageUri={userData?.user_img} />
        <ProfileInput 
          label="ชื่อ" 
          value={editUsername} 
          onChangeText={setEditUsername} 
          inputStyle={{ width: 301 }} 
        />
        <ProfileInput 
          label="เพศ" 
          value={editGender} 
          onChangeText={setEditGender} 
          inputStyle={{ width: 60 }} 
        />
        <ProfileInput 
          label="เบอร์โทรศัพท์" 
          value={editPhone} 
          onChangeText={setEditPhone} 
          keyboardType="phone-pad" 
          inputStyle={{ width: 220 }} 
        />
      </View>

      <View style={styles.buttonContainer}>
        <TouchableOpacity 
          style={[styles.button, styles.primaryButton]} 
          onPress={async () => {
            await handleSave(); // อัพเดตข้อมูล
          }}
        >
          <Text style={styles.primaryButtonText}>บันทึก</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={[styles.button, styles.secondaryButton]} 
          onPress={() => {
            navigation.goBack();
          }}  
        >
          <Text style={styles.secondaryButtonText}>ยกเลิก</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default EditProfileScreen;
