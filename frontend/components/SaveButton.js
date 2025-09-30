SaveButton
import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';

const SaveButton = ({ onPress }) => {
  const navigation = useNavigation();

  return (
    <TouchableOpacity 
      style={styles.button} 
      onPress={() => {
        if (onPress) onPress();
        navigation.goBack(); // 🔙 กลับไปหน้า Mypet.js
      }}
    >
      <Text style={styles.buttonText}>บันทึกข้อมูล</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#005792",
    width: 365,
    height: 36,
    borderRadius: 10,
    shadowColor: "black",
    shadowOffset: { width: 3, height: 5 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
    top:140,
  },
  buttonText: {
    color: "white",
    fontSize: 20,
  },
});

export default SaveButton;
