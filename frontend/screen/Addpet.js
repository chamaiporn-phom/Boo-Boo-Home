import React, { useState } from 'react';
import { View, StyleSheet, Text, TouchableOpacity, Alert, Image } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import * as ImagePicker from 'expo-image-picker';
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
    pet_img: null,
  });

  const handleInputChange = (field, value) => {
    setPetData({ ...petData, [field]: value });
  };

  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 1,
    });

    if (!result.canceled) {
      setPetData({ ...petData, pet_img: result.assets[0] });
    }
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
    } catch (error) {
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

      <View style={styles.imageUploadContainer}>

        <View style={styles.imageWrapper}>
          {petData.pet_img ? (
            <Image source={{ uri: petData.pet_img.uri }} style={styles.petImage} />
          ) : (
            <View style={styles.placeholderImage} />
          )}
          <TouchableOpacity onPress={pickImage} style={styles.imagePickerButton}>
            <Ionicons name="add-circle" size={30} color="#007AFF" />
          </TouchableOpacity>
        </View>

      </View>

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
  imageWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  petImage: {
    width: 76,
    height: 76,
    borderRadius: 38,
    borderWidth: 2,
    borderColor: "#FF4081",
  },
  imageUploadContainer: {
        alignItems: 'center',
        marginTop: 100, // ดันขึ้นให้ไปอยู่ตรงกลางด้านบนของกรอบชื่อ
        top:240,
        zIndex: 1,
        marginTop: -10,
        top: 310,
        width: '100%',
        alignItems: 'flex-end',
        paddingRight: 140,
        zIndex: 1,
        

    },
    
});

export default Savedetail;