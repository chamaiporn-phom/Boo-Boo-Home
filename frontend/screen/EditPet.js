import React, { useState, useEffect } from 'react';
import { View, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import axios from 'axios';
import SaveButton from '../components/SaveButton';
import PetInfoBox from '../components/PetInfoBox';
import { Ionicons } from '@expo/vector-icons';
import Header from '../components/Header';
import Navbar from '../components/Navbar';

const EditPet = ({ route }) => {
  const navigation = useNavigation();
  const { pet_id } = route.params;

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

  const handleSave = async () => {
    const formattedPetData = {
      ...petData,
      sex: petData.gender,
    };
  
    console.log("Data before update:", formattedPetData);
  
    try {
      const response = await axios.put(`http://10.0.2.2:3000/api/updatePetInfo/${pet_id}`, formattedPetData);
      console.log("Pet data updated successfully:", response.data);
      alert("ข้อมูลสัตว์เลี้ยงได้รับการอัพเดตแล้ว");
      navigation.goBack();
    } catch (error) {
      alert("เกิดข้อผิดพลาดในการอัพเดตข้อมูลสัตว์เลี้ยง");
    }
  };

  return (
    <View style={styles.container}>
      <Header />

      <PetInfoBox 
        petData={petData} 
        handleInputChange={handleInputChange} 
        textStyle={styles.petInfoText}
        containerStyle={styles.petInfoBoxContainer}
        petImage={petData.pet_img} // ส่ง pet_img ไปยัง PetInfoBox
      />
      <SaveButton onPress={handleSave} style={styles.saveButton} />

      <Navbar />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: '#F8F9FA',
  },
  petInfoBoxContainer: {
    width: '90%',
    backgroundColor: '#FFF6F6',
    borderRadius: 15,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
    marginTop: 100,
    alignItems: 'center',
  },
  petInfoText: {
    color: '#333',
    fontSize: 16,
    fontWeight: '500',
  },
  saveButton: {
    marginTop: 20,
    marginBottom: 80,
    backgroundColor: '#FF69B4',
    borderRadius: 25,
    paddingVertical: 15,
    paddingHorizontal: 40,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 5,
  },
});

export default EditPet;