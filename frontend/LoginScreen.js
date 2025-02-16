import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import LogoSection from './components/LogoSection';
import InputField from './components/InputField';
import Button from './components/Button';
import InputField2 from './components/InputField2';

const LoginScreen = ({ navigation }) => {
  const handleForgotPasswordPress = () => {
    navigation.navigate('ForgotPassword');  // ลิ้งค์ไปหน้า ForgotPassword
  };

  const handleRegister = () => {
    navigation.navigate('RegisterScreen'); // ชื่อที่ตรงกับใน Stack.Navigator
  };

  const handleLoginPress = () => {
    navigation.navigate('Main');
  };

  return (
    <View style={styles.container}>
      <View style={styles.background1}></View>
      <View style={styles.background2}></View>

      <LogoSection />

      <Text style={styles.loginText}>LOGIN</Text>

      <InputField placeholder="USERNAME" />
      <InputField2 placeholder2="PASSWORD" />

      <TouchableOpacity onPress={handleForgotPasswordPress}>
        <Text style={styles.forgotPasswordText}>Forget password</Text>
      </TouchableOpacity>

      {/* ใช้ Button เดิมและเชื่อมโยงกับฟังก์ชันการนำทาง */}
      <Button onPress={handleLoginPress} title="Login" />

      <TouchableOpacity onPress={handleRegister}>
        <Text style={styles.donthaveaccount}>DON'T HAVE ACCOUNT? REGISTER</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    zIndex: 1,
  },
  forgotPasswordText: {
    color: '#F875AA',
    fontSize: 12,
    fontFamily: 'Vina Sans',
    fontWeight: '400',
    textDecorationLine: 'underline',
    alignSelf: 'center',
    marginTop: 5,
    marginLeft: 210,
  },
  donthaveaccount: {
    color: '#F875AA',
    fontSize: 12,
    fontFamily: 'Vina Sans',
    fontWeight: '400',
    textDecorationLine: 'underline',
    alignSelf: 'center',
    marginTop: 220,
    marginBottom: -200,
  },
  loginText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#F875AA',
    marginBottom: 7,
    marginLeft: -220,
    marginTop: 10,
  },
  background1: {
    position: 'absolute',
    width: 500,
    height: 320,
    backgroundColor: '#98B9ED',
    zIndex: -2,
    top: 1,
  },
  background2: {
    position: 'absolute',
    width: 500,
    height: 700,
    backgroundColor: '#FFF6F6',
    bottom: 1,
    zIndex: -1,
    borderTopLeftRadius: 80,
  },
});

export default LoginScreen;
