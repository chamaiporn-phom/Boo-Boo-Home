import React from 'react';
import { View, Text, TextInput, Image, StyleSheet } from 'react-native';

const PetInfoBox = ({ petData, handleInputChange, containerStyle, petImage }) => {
  return (
    <View style={[styles.card, containerStyle]}>
      {petImage ? (
        <View style={styles.imageContainer}>
          <Image
            source={{ uri: petImage }}
            style={styles.petImage}
          />
        </View>
      ) : (
        <View style={styles.imageContainer}>
          <Image
            source={require('../assets/default_pet.jpg')}
            style={styles.petImage}
          />
        </View>
      )}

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
          value={petData.age.toString()}
          onChangeText={(value) => handleInputChange('age', value)}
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
    top: 140,
    width: 360,
    height: 470,
    padding: 20,
    backgroundColor: '#FFF6F6',
    borderRadius: 15,
    alignItems: 'center',
  },
  imageContainer: {
    top: 10,
    width: 140,
    height: 140,
    borderRadius: 90,
    borderWidth: 4,
    borderColor: '#FF8C94',
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20, 
  },
  petImage: {
    width: 125,
    height: 125,
    borderRadius: 80,
  },
  inputContainer: {
    top: 30,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
    width: '100%',
  },
  label: {
    color: '#98B9ED',
    fontSize: 16,
    fontWeight: 'bold',
    width: 70,
  },
  input: {
    flex: 1,
    borderRadius: 20,
    paddingHorizontal: 15,
    height: 40,
    backgroundColor: 'rgba(158, 184, 235, 0.26)',
  },
  unit: {
    fontSize: 16,
    marginLeft: 6,
    fontWeight: 'bold',
    color: '#98B9ED',
  },
});

export default PetInfoBox;