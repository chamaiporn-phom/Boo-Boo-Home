import React, { useState } from 'react';
import { View, StyleSheet, Text, TouchableOpacity, Image } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import SaveButton from '../components/SaveButton';
import PetInfoBox from '../components/PetInfoBox';
import { Ionicons } from '@expo/vector-icons';
import Header from '../components/Header';
import Navbar from '../components/Navbar';
import * as ImagePicker from 'expo-image-picker';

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

  const handleImagePick = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      alert('Sorry, we need camera roll permissions to make this work!');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 1,
    });

    if (!result.canceled) {
      setPetData({ ...petData, pet_img: result.assets[0].uri });
    }
  };

  const handleSave = async () => {
    try {
      const response = await fetch('http://10.0.2.2:3000/api/createPetProfile', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(petData),
      });

      const result = await response.json();
      if (response.ok) {
        console.log('Pet profile saved:', result);
      } else {
        console.log('Error saving pet profile:', result);
      }
    } catch (error) {
      console.error('Error:', error);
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

      <PetInfoBox petData={petData} handleInputChange={handleInputChange} />

      <TouchableOpacity onPress={handleImagePick} style={styles.imageButton}>
        <Text style={styles.imageButtonText}>Pick Image</Text>
      </TouchableOpacity>

      {petData.pet_img && <Image source={{ uri: petData.pet_img }} style={styles.imagePreview} />}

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
  imageButton: {
    backgroundColor: '#4CAF50',
    padding: 10,
    borderRadius: 8,
    top:-170,
  },
  imageButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
  },
  imagePreview: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginTop: 20,
  },
});

export default Savedetail;