import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';

const AddPetButton = ({ onPress, width }) => {
  return (
    <TouchableOpacity style={[styles.button, { width: width }]} onPress={onPress}>
      <Text style={styles.buttonText}>➕ เพิ่มสุนัข</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    backgroundColor: '#005792',
    padding: 12,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default AddPetButton;
