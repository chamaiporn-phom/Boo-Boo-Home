import React from 'react';
import { View, Text } from 'react-native';
import styles from './styles/homeStyles';
import Header from './components/Header';

const ReservationScreen = () => {
  return (
    <View style={styles.container}>
      <Header title={"จองบริการ"} />
      <Text style={styles.text}>Reservation Page</Text>
    </View>
  );
};

export default ReservationScreen;