import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, Alert } from 'react-native';
import axios from 'axios';

const LoginScreen = ({ navigation }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleLoginPress = async () => {
    try {
      const response = await axios.post('http://10.0.2.2:3000/api/login', { username, password });
    
      if (response.status === 200 && response.data.message === "Login Successful!") {
        Alert.alert('✅ Success', response.data.message);
        
        // หน่วงเวลา 3 วินาทีก่อนเปลี่ยนหน้า
        setTimeout(() => {
          navigation.navigate('Main');
        }, 1000);
    
      } else {
        Alert.alert('❌ Failed', response.data.error || "Login failed. Please try again.");
      }
    } catch (error) {
      // เช็คว่า error มาจาก response หรือการเชื่อมต่อเซิร์ฟเวอร์ล้มเหลว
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
      <Text style={styles.loginText}>LOGIN</Text>

      <TextInput
        style={styles.input}
        placeholder="USERNAME"
        value={username}
        onChangeText={setUsername}
      />
      <TextInput
        style={styles.input}
        placeholder="PASSWORD"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      <TouchableOpacity style={styles.button} onPress={handleLoginPress}>
        <Text style={styles.buttonText}>Login</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  loginText: { fontSize: 24, fontWeight: 'bold', color: '#F875AA' },
  input: { width: 250, height: 40, borderWidth: 1, margin: 10, paddingHorizontal: 10 },
  button: { backgroundColor: '#F875AA', padding: 10, borderRadius: 5 },
  buttonText: { color: 'white', fontSize: 16 },
});

export default LoginScreen;
