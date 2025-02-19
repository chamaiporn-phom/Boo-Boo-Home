import React, { useState } from 'react';
import { View, TouchableOpacity, Text } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import styles from '../styles/EditprofileStyles';
import Header from '../components/Header';
import Navbar from '../components/Navbar';
import ProfileInput from '../components/ProfileInput';
import ProfileeditImage from '../components/ProfileEdit';

const EditProfileScreen = () => {
  const navigation = useNavigation();
  const route = useRoute();

  const { userData } = route.params || {};

  const [editUsername, setEditUsername] = useState(userData?.username || "John Doe");
  const [editGender, setEditGender] = useState(userData?.gender || "Male");
  const [editPhone, setEditPhone] = useState(userData?.phone || "1234567890");

  return (
    <View style={styles.container}>
      <Header />
      <Navbar />

      <View style={styles.box}>
        <ProfileeditImage />
        <ProfileInput label="ชื่อ" value={editUsername} onChangeText={setEditUsername} inputStyle={{ width: 301 }} />
        <ProfileInput label="เพศ" value={editGender} onChangeText={setEditGender} inputStyle={{ width: 60 }} />
        <ProfileInput label="เบอร์โทรศัพท์" value={editPhone} onChangeText={setEditPhone} keyboardType="phone-pad" inputStyle={{ width: 230 }} />
      </View>

      <View style={styles.buttonContainer}>
        <TouchableOpacity 
          style={[styles.button, styles.primaryButton]} 
          onPress={() => {
            // ใช้ replace หรือ setParams เพื่อกลับไปหน้า Profile
            navigation.replace('Profile', {
              updatedData: {
                username: editUsername,
                gender: editGender,
                phone: editPhone
              }
            });
          }}
        >
          <Text style={styles.primaryButtonText}>บันทึก</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[styles.button, styles.secondaryButton]} 
          onPress={() => {
            // ส่ง params กลับพร้อมยกเลิก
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
