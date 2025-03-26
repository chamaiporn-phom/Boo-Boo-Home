import React, { useState } from 'react';
import { View, StyleSheet, Text, TouchableOpacity, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import SaveButton from '../components/SaveButton';
import PetInfoBox from '../components/PetInfoBox';  
import { Ionicons } from '@expo/vector-icons';
import Header from '../components/Header';
import Navbar from '../components/Navbar';

const Savedetail = () => {
  const navigation = useNavigation();

  const [petData, setPetData] = useState({
    name: "",
    gender: "",
    age: "",
    weight: "",
    pet_img: null, // รองรับการอัปโหลดรูปภาพ
  });

  const handleInputChange = (field, value) => {
    setPetData({ ...petData, [field]: value });
  };

  const handleSave = async () => {
    if (!petData.name || !petData.gender || !petData.age || !petData.weight) {
      Alert.alert("กรุณากรอกข้อมูลให้ครบถ้วน!");
      return;
    }

    const formData = new FormData();
    formData.append("name", petData.name);
    formData.append("sex", petData.gender);
    formData.append("age", petData.age);
    formData.append("weight", petData.weight);

    if (petData.pet_img) {
      formData.append("pet_img", {
        uri: petData.pet_img.uri,
        name: "pet_image.jpg",
        type: "image/jpeg",
      });
    }

    try {
      const response = await fetch("http://10.0.2.2:3000/api/createPetProfile", {
        method: "POST",
        body: formData,
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      const result = await response.json();
      Alert.alert("บันทึกข้อมูลสำเร็จ!");
      console.log("API Response:", result);
    } catch (error) {
      console.error("Error:", error);
      Alert.alert("เกิดข้อผิดพลาดในการบันทึกข้อมูล");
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

      {/* ใช้ PetInfoBox */}
      <PetInfoBox petData={petData} handleInputChange={handleInputChange} />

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
});

export default Savedetail;
