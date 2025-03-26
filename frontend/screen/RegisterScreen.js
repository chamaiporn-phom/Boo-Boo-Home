import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, Modal, Alert } from 'react-native'; // เพิ่มการนำเข้า Alert
import Icon from 'react-native-vector-icons/FontAwesome';
import LogoSection from '../components/LogoSection';
import Button from '../components/Button';

const ResisterScreen = ({ navigation }) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [telephone, setTelephone] = useState("");
  const [showLogo, setShowLogo] = useState(true);
  const [modalVisible, setModalVisible] = useState(false);
  const [modalMessage, setModalMessage] = useState("");

  const checkForm = () => {
    if (username && password && confirm && telephone) {
      return password === confirm;
    }
    return false;
  };

  const RegisterSubmit = async () => {
    if (!username || !password || !confirm || !telephone) {
      setModalMessage("กรุณากรอกข้อมูลให้ครบทุกช่อง");
      setModalVisible(true);
      return;
    }
    if (password !== confirm) {
      setModalMessage("รหัสผ่านไม่ตรงกัน");
      setModalVisible(true);
      return;
    }

    try {
      const response = await fetch("http://10.0.2.2:3000/api/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username: username,
          password: password,
          confirm_password: confirm,
          phone_number: telephone,
        })
      });

      const data = await response.json();
      console.log(data);

      if (data.message === "Registration Successful!") {
        // แสดงแจ้งเตือนเมื่อสมัครสำเร็จ
        Alert.alert(
          'Success',
          'Registration successful!',
        );

        // ใช้ setTimeout เพื่อทำการนำทางไปหน้า Login หลังจากแสดง Alert เสร็จ
        setTimeout(() => {
          navigation.navigate('LoginScreen');
        }, 1000);  // 2000ms = 2 วินาที
      } else {
        setModalMessage(data.error || "Registration failed. Please try again.");
        setModalVisible(true);
      }
    } catch (error) {
      console.error("Registration error:", error);
      setModalMessage("เกิดข้อผิดพลาดในการเชื่อมต่อ");
      setModalVisible(true);
    }
  };

  return (
    <View style={styles.container}>
      {showLogo && <LogoSection />}
      <View style={styles.background1}></View>
      <View style={styles.background2}></View>
      <Text style={styles.loginText}>REGISTER</Text>

      <View style={styles.inputContainer}>
        <Icon name="envelope" size={20} color="#C0C0C0" style={styles.icon} />
        <TextInput
          style={styles.input}
          placeholder="USERNAME"
          placeholderTextColor="#C0C0C0"
          onChangeText={setUsername}
          onFocus={() => setShowLogo(false)}
          onBlur={() => setShowLogo(true)}
        />
      </View>
      <View style={styles.inputContainer}>
        <Icon name="lock" size={20} color="#C0C0C0" style={styles.icon} />
        <TextInput
          style={styles.input}
          placeholder="PASSWORD"
          placeholderTextColor="#C0C0C0"
          onChangeText={setPassword}
          onFocus={() => setShowLogo(false)}
          onBlur={() => setShowLogo(true)}
        />
      </View>
      <View style={styles.inputContainer}>
        <Icon name="lock" size={20} color="#C0C0C0" style={styles.icon} />
        <TextInput
          style={styles.input}
          placeholder="CONFIRM PASSWORD"
          placeholderTextColor="#C0C0C0"
          onChangeText={setConfirm}
          onFocus={() => setShowLogo(false)}
          onBlur={() => setShowLogo(true)}
        />
      </View>

      <View style={styles.inputContainer}>
        <Icon name="phone" size={20} color="#C0C0C0" style={styles.icon} />
        <TextInput
          style={styles.input}
          placeholder="TELEPHONE"
          placeholderTextColor="#C0C0C0"
          onChangeText={setTelephone}
          onFocus={() => setShowLogo(false)}
          onBlur={() => setShowLogo(true)}
        />
      </View>
      <View style={styles.donthaveaccount1}>
        <Button
          onPress={RegisterSubmit}
          title="Register"
          disabled={!checkForm()}
        />
      </View>

      <TouchableOpacity onPress={() => navigation.navigate('LoginScreen')}>
        <Text style={styles.donthaveaccount}>ALREADY HAVE AN ACCOUNT? LOGIN</Text>
      </TouchableOpacity>

      <Modal
        animationType="fade"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <Text style={styles.modalText}>{modalMessage}</Text>
            <TouchableOpacity
              style={styles.closeButton}
              onPress={() => setModalVisible(false)}
            >
              <Text style={styles.closeButtonText}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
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
    fontSize: 24,
    fontWeight: 'bold',
    color: '#F875AA',
    marginBottom: 10,
    left: -100,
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
    height: 50,
    borderWidth: 1,
    marginBottom: 15,
    borderColor: '#D3D3D3',
  },
  icon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    fontSize: 12,
    color: '#333',
  },
  donthaveaccount1: {
    marginTop: -100,
    marginBottom: 50,
    alignItems: 'center',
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
  modalOverlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContainer: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 10,
    width: '80%',
    alignItems: 'center',
  },
  modalText: {
    fontSize: 16,
    marginBottom: 20,
  },
  closeButton: {
    backgroundColor: '#F875AA',
    padding: 10,
    borderRadius: 5,
  },
  closeButtonText: {
    color: 'white',
    fontSize: 14,
  },
});

export default ResisterScreen;
