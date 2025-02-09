import React from 'react';
import { View, Text } from 'react-native';
import styles from './styles/mypetStyles';

const PetScreen = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>My Pet Page</Text>
    </View>
  );
};
export default PetScreen;