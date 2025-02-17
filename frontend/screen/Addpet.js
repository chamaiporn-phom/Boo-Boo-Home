// Savedetail.js
import React, { useState } from 'react';
import { View, StyleSheet, Text, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import SaveButton from '../components/SaveButton';
import PetInfoBox from '../components/PetInfoBox';  // Import PetInfoBox
import { Ionicons } from '@expo/vector-icons';
import Header from '../components/Header';
import Navbar from '../components/Navbar';

const Savedetail = () => {
  const navigation = useNavigation();

  const [petData, setPetData] = useState({
    name: "ขนมต้ม",
    gender: "ชาย",
    age: "4.4",
    weight: "5.6"
  });

  const handleInputChange = (field, value) => {
    setPetData({ ...petData, [field]: value });
  };

  return (
    <View style={styles.container}>
      <Header />

      <View>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#FFFFFF" />
        </TouchableOpacity>
        <Text style={styles.headerText}>ข้อมูลสุนัข</Text>
      </View>

      {/* ใช้ PetInfoBox */}
      <PetInfoBox petData={petData} handleInputChange={handleInputChange} />

      <SaveButton />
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
  headerText: {
    fontSize: 18,
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
});

export default Savedetail;
