import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';

const PetCard = ({ pet, onEdit, style }) => {
  return (
    <View style={[styles.card, style]}>
      <Image source={{ uri: pet.image }} style={styles.image} />
      <View style={styles.info}>
        <Text style={styles.name}>{pet.name}</Text>
        <Text>เพศ: {pet.gender}</Text>
        <Text>อายุ: {pet.age}</Text>
        <Text>น้ำหนัก: {pet.weight}</Text>
      </View>
      <TouchableOpacity style={styles.editButton} onPress={onEdit}>
        <Text style={styles.editText}>✏️</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 15,
    marginVertical: 5,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 3,
  },
  image: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginRight: 10,
  },
  info: {
    flex: 1,
  },
  name: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  editButton: {
    padding: 5,
  },
  editText: {
    fontSize: 20,
    color: '#007AFF',
  },
});

export default PetCard;
