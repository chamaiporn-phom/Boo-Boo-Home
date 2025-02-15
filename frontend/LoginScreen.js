import React from 'react';
import { View, TextInput, StyleSheet, Text, TouchableOpacity, Image } from 'react-native';
import Svg, { Path } from 'react-native-svg';

const LoginScreen = () => {
  const handleForgotPasswordPress = () => {
    console.log('Forget password clicked');
  };

  const handleRegister = () => {
    console.log('Register clicked');
  };

  const handleLoginPress = () => {
    console.log('Login button clicked');
  };

  return (
    <View style={styles.container}>
      {/* พื้นหลังของ div */}
      <View style={styles.background1}></View>
      <View style={styles.background2}></View>

      {/* โลโก้และข้อความ */}
      <View style={styles.logoContainer}>
        <Image
          source={require('./assets/logo.png')} // เปลี่ยนเป็น path ของโลโก้ที่ต้องการ
          style={styles.logo}
        />
        
        {/* ข้อความ */}
        <View style={styles.textContainer}>
          <Text style={styles.textOne}>WELCOME TO</Text>
          <Text style={styles.textTwo}>BOO BOO HOME</Text>
        </View>
      </View>
      <Text style={styles.loginText}>LOGIN</Text> 
      {/* ช่องกรอก Username */}
      <View style={styles.inputContainer}>
        <Svg width="24" height="25" viewBox="0 0 24 25" fill="none">
          <Path
            d="M22 6.34C22 5.24 21.1 4.34 20 4.34H4C2.9 4.34 2 5.24 2 6.34V18.34C2 19.44 2.9 20.34 4 20.34H20C21.1 20.34 22 19.44 22 18.34V6.34ZM20 6.34L12 11.34L4 6.34H20ZM20 18.34H4V8.34L12 13.34L20 8.34V18.34Z"
            fill="#A7989E"
            fillOpacity="0.55"
          />
        </Svg>
        <TextInput
          style={styles.input}
          placeholder="USERNAME"
          placeholderTextColor="rgba(167, 152, 158, 0.55)"
        />
      </View>

      {/* ช่องกรอก PASSWORD */}
      <View style={styles.inputContainer}>
        <Svg width="24" height="25" viewBox="0 0 24 25" fill="none">
          <Path
            d="M18 7.91414H15.2V5.94986C15.2 4.59536 14.6521 3.29633 13.677 2.33856C12.7018 1.38078 11.3791 0.842712 10 0.842712C8.62087 0.842712 7.29823 1.38078 6.32304 2.33856C5.34786 3.29633 4.8 4.59536 4.8 5.94986V7.91414H2C1.46957 7.91414 0.960859 8.12109 0.585786 8.48947C0.210714 8.85784 0 9.35747 0 9.87843V20.8784C0 21.3994 0.210714 21.899 0.585786 22.2674C0.960859 22.6358 1.46957 22.8427 2 22.8427H18C18.5304 22.8427 19.0391 22.6358 19.4142 22.2674C19.7893 21.899 20 21.3994 20 20.8784V9.87843C20 9.35747 19.7893 8.85784 19.4142 8.48947C19.0391 8.12109 18.5304 7.91414 18 7.91414ZM7.2 5.94986C7.2 5.22051 7.495 4.52104 8.0201 4.00531C8.5452 3.48959 9.25739 3.19986 10 3.19986C10.7426 3.19986 11.4548 3.48959 11.9799 4.00531C12.505 4.52104 12.8 5.22051 12.8 5.94986V7.91414H7.2V5.94986ZM17.6 20.4856H2.4V10.2713H17.6V20.4856ZM10 11.4499C9.25759 11.4501 8.53838 11.7039 7.96556 12.1677C7.39273 12.6316 7.00194 13.2766 6.86012 13.9923C6.71829 14.708 6.83426 15.4499 7.18817 16.0909C7.54207 16.7319 8.11188 17.232 8.8 17.5057V18.1284C8.8 18.441 8.92643 18.7408 9.15147 18.9618C9.37652 19.1828 9.68174 19.307 10 19.307C10.3183 19.307 10.6235 19.1828 10.8485 18.9618C11.0736 18.7408 11.2 18.441 11.2 18.1284V17.5057C11.8881 17.232 12.4579 16.7319 12.8118 16.0909C13.1657 15.4499 13.2817 14.708 13.1399 13.9923C12.9981 13.2766 12.6073 12.6316 12.0344 12.1677C11.4616 11.7039 10.7424 11.4501 10 11.4499ZM10 13.807C10.1582 13.807 10.3129 13.8531 10.4445 13.9394C10.576 14.0257 10.6786 14.1485 10.7391 14.292C10.7997 14.4356 10.8155 14.5936 10.7846 14.746C10.7538 14.8984 10.6776 15.0384 10.5657 15.1483C10.4538 15.2582 10.3113 15.333 10.1561 15.3633C10.0009 15.3936 9.84003 15.3781 9.69385 15.3186C9.54767 15.2591 9.42273 15.1584 9.33482 15.0292C9.24692 14.9 9.2 14.7481 9.2 14.5927C9.2 14.3843 9.28429 14.1845 9.43431 14.0371C9.58434 13.8898 9.78783 13.807 10 13.807Z"
            fill="#CFC7CA"
            fillOpacity="0.55"
          />
        </Svg>
        <TextInput
          style={styles.input}
          placeholder="PASSWORD"
          placeholderTextColor="rgba(167, 152, 158, 0.55)"
        />
      </View>

      {/* ข้อความ Forget password */}
      <TouchableOpacity onPress={handleForgotPasswordPress}>
        <Text style={styles.forgotPasswordText}>Forget password</Text>
      </TouchableOpacity>

      {/* ปุ่ม Login */}
      <TouchableOpacity style={styles.loginButton} onPress={handleLoginPress}>
        <Text style={styles.loginButtonText}>Login</Text>
      </TouchableOpacity>

      {/* ข้อความ DON'T HAVE ACCOUNT? */}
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
  },
  logoContainer: {
    position: 'absolute', // ทำให้วางตำแหน่งแบบอิสระ
    top: 150, // หรือ 0 ถ้าต้องการชิดขอบบน
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  logo: {
    width: 100,
    height: 100,
    marginRight: 10, // ระยะห่างระหว่างโลโก้และข้อความ
  },
  textContainer: {
    textAlign: 'center',
  },
  textTwo: {
    width: 228,
    textAlign: 'center',
    color: '#005792',
    fontSize: 30,
    fontFamily: 'Unica One',
    fontWeight: '400',
    wordWrap: 'break-word',
    textShadow: '0px 4px 4px rgba(0, 0, 0, 0.25)',
  },
  textOne: {
    width: 203,
    textAlign: 'center',
    color: '#FFF6F6',
    fontSize: 30,
    fontFamily: 'Unica One',
    fontWeight: '400',
    wordWrap: 'break-word',
    textShadow: '0px 4px 4px rgba(0, 0, 0, 0.25)',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    width: 300,
    height: 45,
    paddingHorizontal: 15,
    backgroundColor: 'white',
    borderRadius: 5,
    borderWidth: 1,
    borderColor: '#B6C9F0',
    marginBottom: 10,
  },
  input: {
    flex: 1,
    fontSize: 15,
    fontFamily: 'Unica One',
    fontWeight: '400',
    color: '#000',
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
  loginButton: {
    backgroundColor: '#005792',
    width: 300,
    height: 45,
    paddingLeft: 29,
    paddingRight: 29,
    paddingTop: 6,
    paddingBottom: 6,
    boxShadow: '0px 5px 4px rgba(0, 0, 0, 0.25)',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 10,
    display: 'inline-flex',
    marginTop: 200,
    marginBottom: -200,
  },
  loginButtonText: {
    color: '#FAF9F6',
    fontSize: 20,
    fontFamily: 'Unica One',
    fontWeight: '400',
    wordWrap: 'break-word',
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
    marginBottom: 7, // เพิ่มระยะห่างระหว่างโลโก้กับข้อความ
    marginLeft: -220,
    marginTop: 10,
  },
  background1: {
    position: 'absolute',
    width: 500,
    height: 670,
    backgroundColor: '#FFF6F6',
    boxShadow: '0px 5px 10px rgba(0, 0, 0, 0.25)',
    borderTopLeftRadius: 60,
    zIndex: -1, // อยู่ข้างหลังเนื้อหา
    bottom: 0,
    left: 0,
    right: 0,
  },
  background2: {
    position: 'absolute',
    width: 500,
    height: 722,
    backgroundColor: '#98B9ED',
    boxShadow: '0px 5px 10px rgba(0, 0, 0, 0.25)',
    zIndex: -2, // อยู่ข้างหลัง background1
    top: 0,
    left: 0,
    right: 0,
  },
  innerContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1, // ให้เนื้อหาของคุณอยู่ข้างหน้าของ background
  },
});

export default LoginScreen;
