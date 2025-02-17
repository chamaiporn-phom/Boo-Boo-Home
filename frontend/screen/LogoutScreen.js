import React from 'react';
import { View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import styles from '../styles/EditprofileStyles';
import Header from '../components/Header';
import Navbar from '../components/Navbar';
import LoginRegisButton from '../components/LoginRegisButtonpageLogout';

const LogoutScreen = () => {
  const navigation = useNavigation()
  return (
    <View style={styles.container}>
        <Header />
        <Navbar />
        <View style={{ marginTop: 20 }}>
          <LoginRegisButton 
              text="LOGIN" 
              backgroundColor="#005792" 
              textColor="#FAF9F6" 
              onPress={() => navigation.navigate('LoginScreen')}
          />
          <LoginRegisButton 
              text="REGISTER" 
              backgroundColor="#C0C0C0" 
              textColor="white" 
              onPress={() => navigation.navigate('RegisterScreen')} 
          />
        </View>
    </View>
  );
};
export default LogoutScreen;