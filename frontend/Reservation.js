import React from 'react';
import { View, Text } from 'react-native';
import styles from './styles/homeStyles';
import Header from './components/Header';

const ReservationScreen = () => {
  return (
    <View style={styles.container}>
      <Header title={"จองบริการ"} />
    </View>
  );
};

export default ReservationScreen;