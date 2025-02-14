import React from 'react';
import { View } from 'react-native';
import Header from './components/Header';
import Navbar from './components/Navbar';
import styles from './styles/EditprofileStyles';

const RegisterScreen = () => {
  return (
    <View style={styles.container}>
        <Header />
        <Navbar />
    </View>
  );
};
export default RegisterScreen;