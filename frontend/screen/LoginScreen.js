import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, Alert } from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome'; // ใช้ไอคอน
import axios from 'axios';
import LogoSection from '../components/LogoSection';
import Button from '../components/Button';

const LoginScreen = ({ navigation }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isPasswordFocused, setIsPasswordFocused] = useState(false); // สถานะเพื่อตรวจสอบว่าช่อง password ได้รับการคลิกหรือยัง

  const handleLoginPress = async () => {
    try {
      const response = await axios.post('http://10.0.2.2:3000/api/login', { username, password });

      if (response.status === 200 && response.data.message === "Login Successful!") {
        Alert.alert('✅ Success', response.data.message);

        // หน่วงเวลา 1 วินาทีก่อนเปลี่ยนหน้า
        setTimeout(() => {
          navigation.navigate('Main');
        }, 1000);

      } else {
        Alert.alert('❌ Failed', response.data.error || "Login failed. Please try again.");
      }
    } catch (error) {
      if (error.response) {
        Alert.alert('Error', error.response.data.error || "An error occurred.");
      } else {
        Alert.alert('Error', 'Failed to connect to server');
      }
      console.error(error);
    }
  };

  return (
    <View style={styles.container}>
      {/* แสดง LogoSection เมื่อช่อง password ยังไม่ได้รับการคลิก */}
      {!isPasswordFocused && <LogoSection />}
      <View style={styles.background1}></View>
      <View style={styles.background2}></View>
      <Text style={styles.loginText}>LOGIN</Text>

      {/* ช่องกรอก Username */}
      <View style={styles.inputContainer}>
        <Icon name="envelope" size={22} color="#C0C0C0" style={styles.icon} />
        <TextInput
          style={styles.input}
          placeholder="USERNAME"
          placeholderTextColor="#C0C0C0"
          value={username}
          onChangeText={setUsername}
        />
      </View>

      {/* ช่องกรอก Password */}
      <View style={styles.inputContainer}>
        <Icon name="lock" size={29} color="#C0C0C0" style={styles.icon2} />
        <TextInput
          style={styles.input}
          placeholder="PASSWORD"
          placeholderTextColor="#C0C0C0"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
          // เมื่อช่อง password ได้รับการคลิก (onFocus) ให้ซ่อน LogoSection
          onFocus={() => setIsPasswordFocused(true)}
          // เมื่อช่อง password สูญเสียการโฟกัส (onBlur) ให้แสดง LogoSection
          onBlur={() => setIsPasswordFocused(false)}
        />
      </View>
      <TouchableOpacity onPress={() => navigation.navigate('LoginScreen')}>
        <Text style={styles.donthaveaccount3}>FORGET PASSWORD</Text>
      </TouchableOpacity>

      {/* ปุ่ม Login */}
      <View style={styles.donthaveaccount2}>
      <Button onPress={handleLoginPress} title="Login" />

      {/* ลิงก์ไปหน้า Register */}
      <TouchableOpacity onPress={() => navigation.navigate('RegisterScreen')}>
        <Text style={styles.donthaveaccount}>DON'T HAVE AN ACCOUNT? REGISTER</Text>
      </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  loginText: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#F875AA',
    marginBottom: 10,
    marginTop:-60,
    left: -120,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF6F6',
    borderRadius: 10,
    paddingHorizontal: 15,
    paddingVertical: 5,
    marginVertical: 5,
    width: '80%',
    height: '50',
    borderWidth: 1,
    marginBottom: 15,
    borderColor: '#D3D3D3',
  },
  icon: {
    marginRight: 10,
  },
  icon2: {
    marginRight: 12,
    marginLeft: 2,
  },
  input: {
    flex: 1,
    fontSize: 12,
    color: '#333',
  },
  donthaveaccount3: {
    color: '#F875AA',
    fontSize: 12,
    textDecorationLine: 'underline',
    left:100
  },
  donthaveaccount2: {
    marginTop: 50,
    marginBottom: -30,
    alignItems:'center',
  },
  donthaveaccount: {
    color: '#F875AA',
    fontSize: 12,
    fontWeight: '400',
    textDecorationLine: 'underline',
    marginTop: 250,
    marginBottom: -600,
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
