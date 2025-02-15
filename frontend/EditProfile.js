import React, { useState} from 'react';
import { View, TouchableOpacity, Text } from 'react-native';
import styles from './styles/EditprofileStyles';
import Header from './components/Header';
import Navbar from './components/Navbar'; // อย่าลืม import Navbar
import ProfileInput from './components/ProfileInput';
import ProfileeditImage from './components/ProfileEdit';

const EditProfileScreen = ({ route,navigation }) => {
  // รับค่าจาก ComProfile เมื่อกดแก้ไข
  const { username, gender, phone } = route.params || {};
  
  const [editUsername, setEditUsername] = useState(username || "John Doe");
  const [editGender, setEditGender] = useState(gender || "Male");
  const [editPhone, setEditPhone] = useState(phone || "1234567890");

  const [isEditing, setIsEditing] = useState(true);  // เข้าสู่โหมดแก้ไขทันที

  return (
    <View style={styles.container}>
        {/* แสดง Header */}
        <Header/>
        
        {/* แสดง Navbar */}
        <Navbar/>
        
        <View style={styles.box}>
            <ProfileeditImage />
            {/* แสดง input fields เมื่ออยู่ในโหมดแก้ไข */}
            <ProfileInput label="ชื่อ" value={editUsername} onChangeText={setEditUsername} inputStyle={{ width: 301 }}/>
            <ProfileInput label="เพศ" value={editGender} onChangeText={setEditGender} inputStyle={{ width: 60 }}/>
            <ProfileInput label="เบอร์โทรศัพท์" value={editPhone} onChangeText={setEditPhone} keyboardType="phone-pad" inputStyle={{ width: 230 }}/>
        </View>

        <View style={styles.buttonContainer}>
            {/* ปุ่มบันทึก */}
            <TouchableOpacity 
                style={[styles.button, styles.primaryButton]} 
                onPress={() => {
                    // เมื่อกดบันทึก ควรบันทึกข้อมูลและกลับไปที่หน้า Profile
                    navigation.goBack();  // หรือสามารถส่งค่ากลับไปยังหน้า ComProfile
                }}
            >
                <Text style={styles.primaryButtonText}>บันทึก</Text>
            </TouchableOpacity>
            
            {/* ปุ่มยกเลิก */}
            <TouchableOpacity 
                style={[styles.button, styles.secondaryButton]} 
                onPress={() => navigation.goBack()}  // ยกเลิกและกลับไปหน้าเดิม
            >
                <Text style={styles.secondaryButtonText}>ยกเลิก</Text>
            </TouchableOpacity>
        </View>
    </View>
  );
};

export default EditProfileScreen;
