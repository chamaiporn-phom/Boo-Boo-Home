// PetInfoBox.js
import React from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';
import ProfileImage from './ProfileImage2';  // Make sure to import ProfileImage

const PetInfoBox = ({ petData, handleInputChange }) => {
  return (
    <View style={styles.card}>
      <ProfileImage />

      {/* TextInput สำหรับแก้ไขข้อมูล */}
      <View style={styles.inputContainer}>
        <Text style={styles.label}>ชื่อ:</Text>
        <TextInput
          style={styles.input}
          value={petData.name}
          onChangeText={(text) => handleInputChange("name", text)}
        />
      </View>

      <View style={styles.inputContainer}>
        <Text style={styles.label}>เพศ:</Text>
        <TextInput
          style={styles.input}
          value={petData.gender}
          onChangeText={(text) => handleInputChange("gender", text)}
        />
      </View>

      <View style={styles.inputContainer}>
        <Text style={styles.label}>อายุ:</Text>
        <TextInput
          style={styles.input}
          value={petData.age}
          keyboardType="numeric"
          onChangeText={(text) => handleInputChange("age", text)}
        />
        <Text style={styles.unit}>ขวบ</Text>
      </View>

      <View style={styles.inputContainer}>
        <Text style={styles.label}>น้ำหนัก:</Text>
        <TextInput
          style={styles.input}
          value={petData.weight}
          keyboardType="numeric"
          onChangeText={(text) => handleInputChange("weight", text)}
        />
        <Text style={styles.unit}>กิโลกรัม</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    width: 360,
    padding: 20,
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    marginTop: 20,
    alignItems: 'center',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
    width: '100%',
  },
  label: {
    fontSize: 16,
    fontWeight: 'bold',
    width: 70,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    paddingHorizontal: 10,
    height: 40,
    backgroundColor: '#F9F9F9',
  },
  unit: {
    fontSize: 14,
    marginLeft: 8,
    color: '#777',
  },
});

export default PetInfoBox;
