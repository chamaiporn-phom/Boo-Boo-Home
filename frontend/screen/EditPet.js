import React, { useState, useEffect } from 'react';
import { View, StyleSheet, Text, TouchableOpacity, Image } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import axios from 'axios'; // นำเข้า axios
import SaveButton from '../components/SaveButton';
import PetInfoBox from '../components/PetInfoBox';  // Import PetInfoBox
import { Ionicons } from '@expo/vector-icons';
import Header from '../components/Header';
import Navbar from '../components/Navbar';

const EditPet = ({ route }) => {
  const navigation = useNavigation();
  const { pet_id } = route.params; // รับ pet_id จาก navigation params

  const [petData, setPetData] = useState({
    name: "",
    gender: "",
    age: "",
    weight: "",
    pet_img: ""
  });

  useEffect(() => {
    const fetchPetData = async () => {
      try {
        const response = await axios.get(`http://10.0.2.2:3000/api/getPetInfo/${pet_id}`);
        setPetData({
          name: response.data.name,
          gender: response.data.sex,
          age: response.data.age,
          weight: response.data.weight,
          pet_img: response.data.pet_img
        });
        console.log(response.data.age);
      } catch (error) {
        console.error("Error fetching pet data:", error);
        alert("เกิดข้อผิดพลาดในการดึงข้อมูลสัตว์เลี้ยง");
      }
    };

    fetchPetData();
  }, [pet_id]);

  const handleInputChange = (field, value) => {
    setPetData((prevState) => ({
      ...prevState,
      [field]: value,
    }));
    console.log("Updated petData:", { ...petData, [field]: value });
  };

  // ฟังก์ชันสำหรับบันทึกข้อมูล
  const handleSave = async () => {
    const formattedPetData = {
      ...petData,
      sex: petData.gender, // เปลี่ยน gender -> sex
    };
  
    console.log("Data before update:", formattedPetData);
  
    try {
      const response = await axios.put(`http://10.0.2.2:3000/api/updatePetInfo/${pet_id}`, formattedPetData);
      console.log("Pet data updated successfully:", response.data);
      alert("ข้อมูลสัตว์เลี้ยงได้รับการอัพเดตแล้ว");
    } catch (error) {
      alert("เกิดข้อผิดพลาดในการอัพเดตข้อมูลสัตว์เลี้ยง");
    }
  };

  return (
    <View style={styles.container}>
      <Header />

      <View>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#FFFFFF" />
        </TouchableOpacity>
      </View>

      {/* แสดงภาพสัตว์เลี้ยง */}
      {petData.pet_img ? (
        <Image
            source={{ uri: petData.pet_img }} // ใช้ petData.pet_img เป็น URL ของภาพ
            style={styles.petImage}
        />
      ) : (
        <Image
            source={require('../assets/Taohu.png')} // ใช้ภาพ Taohu.png เมื่อไม่มี URL
            style={styles.petImage}
        />
      )}

      {/* ใช้ PetInfoBox */}
      <PetInfoBox petData={petData} handleInputChange={handleInputChange} />

      {/* ปุ่มบันทึกข้อมูล */}
      <SaveButton onPress={handleSave} />

      <Navbar />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: '#F5F5F5',
  },
  backButton: {
    position: 'absolute',
    left: 20,
    bottom: 15,
  },
  petImage: {
    width: 100, // กำหนดขนาดของภาพ
    height: 100, // กำหนดขนาดของภาพ
    borderRadius: 10, // ทำมุมภาพให้โค้ง
    top:170,
    zIndex: 1,
    marginBottom:-80,
  },
  headerText: {
    fontSize: 18,
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
});

export default EditPet;
