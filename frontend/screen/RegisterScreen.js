import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput } from 'react-native';
import LogoSection from '../components/LogoSection';
import InputField from '../components/InputField';
import Button from '../components/Button';
import InputField2 from '../components/InputField2';
import InputField3 from '../components/InputField3';

const ResisterScreen = ({ navigation }) => {
  const [ username, setUsername ] = useState("");
  const [ password, setPassword ] = useState("");
  const [ confirm, setConfirm ] = useState("");
  const [ telphone, setTelephone ] = useState("");

  async function RegisterSubmit() {
    const response = await fetch("http://10.0.2.2:3000/api/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        username: username, 
        password: password,
        confirm_password: confirm,
        phone_number: telphone,
      })
    })
    const data = await response.json();
    console.log(data)
  }

  const handleRegister = () => {
    navigation.navigate('LoginScreen'); // ชื่อที่ตรงกับใน Stack.Navigator
  };

  const handleLoginPress = () => {
    navigation.navigate('LoginScreen');
  };

  return (
    <View style={styles.container}>
      <View style={styles.background1}></View>
      <View style={styles.background2}></View>

      <LogoSection />

      <Text style={styles.loginText}>REGISTER</Text>

      <TextInput placeholder="USERNAME" onChangeText={text => setUsername(text)} />
      <TextInput placeholder="PASSWORD" onChangeText={text => setPassword(text)} />
      <TextInput placeholder="CONFIRM PASSWORD" onChangeText={text => setConfirm(text)} />
      <TextInput placeholder="TELEPHONE" onChangeText={text => setTelephone(text)} />


      {/* ใช้ Button เดิมและเชื่อมโยงกับฟังก์ชันการนำทาง */}
      <Button onPress={RegisterSubmit} title="Login" />

      <TouchableOpacity onPress={handleRegister}>
        <Text style={styles.donthaveaccount}>ALREADY HAVE ON ACCOUNT? LOGIN</Text>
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
    marginLeft: -185,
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

export default ResisterScreen;
