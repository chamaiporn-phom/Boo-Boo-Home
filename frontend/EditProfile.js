import React from 'react';
import { View } from 'react-native';
import styles from './styles/profileStyles';
import Header from './components/Header';
import Navbar from './components/Navbar';
import ComEditProfile from './components/ComEditProfile'

const EditProfileScreen = () => {
  return (
    <View style={styles.container}>
        <Header />
        <Navbar />
        <ComEditProfile />
    </View>
  );
};
export default EditProfileScreen;