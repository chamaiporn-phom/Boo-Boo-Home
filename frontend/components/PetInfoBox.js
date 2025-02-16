import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const PetInfoBox = ({ label, value, unit }) => {
  return (
    <View style={styles.infoBox}>
      <Text style={styles.label}>{label} :</Text>
      <Text style={styles.value}>{value} {unit}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  infoBox: {
    flexDirection: 'row',
    marginVertical: 5,
    alignItems: 'center',
  },
  label: {
    color: '#98B9ED',
    fontSize: 20,
    fontFamily: 'Unica One',
  },
  value: {
    color: '#A7989E',
    fontSize: 15,
    fontFamily: 'Unica One',
    marginLeft: 10,
  },
});

export default PetInfoBox;
