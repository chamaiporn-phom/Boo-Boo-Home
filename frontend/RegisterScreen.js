import React from 'react';
import { View, TextInput, StyleSheet, Text, TouchableOpacity, Image } from 'react-native';
import Svg, { Path } from 'react-native-svg';

const RegisterScreen = () => {
  const handleBack = () => {
    console.log('Back clicked');
  };

  const handleLogin = () => {
    console.log('Login clicked');
  };

  const handleRegisterPress = () => {
    console.log('Register button clicked');
  };

  return (
    <View style={styles.container}>
      {/* พื้นหลังของ div */}
      <View style={styles.background1}></View>
      <View style={styles.background2}></View>

      {/* โลโก้ด้านบนซ้าย */}
      <TouchableOpacity style={styles.back} onPress={handleBack}>
        <Image source={require("./assets/back.png")} style={styles.back} />
      </TouchableOpacity>

      {/* โลโก้และข้อความ */}
      <View style={styles.logoContainer}>
        <Image
          source={require('./assets/logo.png')} // เปลี่ยนเป็น path ของโลโก้ที่ต้องการ
          style={styles.logo1}
        />
        <Image
          source={require('./assets/logo.png')} // เปลี่ยนเป็น path ของโลโก้ที่ต้องการ
          style={styles.logo2}
        />
      </View>
      <Text style={styles.registerText}>REGISTER</Text> 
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

      {/* ช่องกรอก CONFIRM PASSWORD */}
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
          placeholder="CONFIRM PASSWORD"
          placeholderTextColor="rgba(167, 152, 158, 0.55)"
        />
      </View>

      {/* ช่องกรอก CONFIRM PASSWORD */}
      <View style={styles.inputContainer}>
      <Svg width="21" height="21" viewBox="0 0 21 21" fill="none" xmlns="http://www.w3.org/2000/svg">
            <Path d="M11.0277 7.18574C11.6907 7.18574 12.3266 7.44913 12.7954 7.91797C13.2643 8.38681 13.5277 9.0227 13.5277 9.68574C13.5277 9.90675 13.6155 10.1187 13.7717 10.275C13.928 10.4313 14.14 10.5191 14.361 10.5191C14.582 10.5191 14.794 10.4313 14.9503 10.275C15.1065 10.1187 15.1943 9.90675 15.1943 9.68574C15.1943 8.58067 14.7553 7.52086 13.9739 6.73946C13.1925 5.95806 12.1327 5.51907 11.0277 5.51907C10.8067 5.51907 10.5947 5.60687 10.4384 5.76315C10.2821 5.91943 10.1943 6.13139 10.1943 6.35241C10.1943 6.57342 10.2821 6.78538 10.4384 6.94166C10.5947 7.09794 10.8067 7.18574 11.0277 7.18574Z" fill="#CFC7CA"/>
            <Path d="M11.0276 3.85241C12.5747 3.85241 14.0585 4.46699 15.1524 5.56096C16.2464 6.65492 16.861 8.13865 16.861 9.68575C16.861 9.90676 16.9488 10.1187 17.105 10.275C17.2613 10.4313 17.4733 10.5191 17.6943 10.5191C17.9153 10.5191 18.1273 10.4313 18.2836 10.275C18.4398 10.1187 18.5276 9.90676 18.5276 9.68575C18.5276 7.69662 17.7375 5.78897 16.3309 4.38244C14.9244 2.97592 13.0168 2.18575 11.0276 2.18575C10.8066 2.18575 10.5947 2.27354 10.4384 2.42982C10.2821 2.5861 10.1943 2.79806 10.1943 3.01908C10.1943 3.24009 10.2821 3.45205 10.4384 3.60833C10.5947 3.76461 10.8066 3.85241 11.0276 3.85241ZM18.3193 13.7774C18.2735 13.6436 18.1943 13.5237 18.0894 13.429C17.9844 13.3342 17.857 13.2677 17.7193 13.2357L12.7193 12.0941C12.5836 12.0633 12.4423 12.067 12.3084 12.1049C12.1745 12.1427 12.0522 12.2135 11.9526 12.3107C11.836 12.4191 11.8276 12.4274 11.286 13.4607C9.4882 12.6332 8.04784 11.1869 7.22763 9.38575C8.28596 8.85241 8.2943 8.85241 8.40263 8.72741C8.49989 8.62788 8.57067 8.50557 8.60852 8.37165C8.64636 8.23773 8.65007 8.09646 8.61929 7.96075L7.47763 3.01908C7.44567 2.88133 7.37918 2.75397 7.28442 2.649C7.18965 2.54404 7.06974 2.46491 6.93596 2.41908C6.74104 2.35059 6.54018 2.30038 6.33596 2.26908C6.12528 2.22056 5.91038 2.19265 5.6943 2.18575C4.67763 2.18575 3.70261 2.58961 2.98372 3.3085C2.26483 4.02739 1.86096 5.00242 1.86096 6.01908C1.86537 9.42134 3.21887 12.683 5.62463 15.0887C8.03039 17.4945 11.292 18.848 14.6943 18.8524C15.1977 18.8524 15.6962 18.7533 16.1612 18.5606C16.6263 18.368 17.0489 18.0856 17.4049 17.7297C17.7608 17.3737 18.0432 16.9511 18.2358 16.486C18.4285 16.0209 18.5276 15.5225 18.5276 15.0191C18.5271 14.807 18.5104 14.5953 18.4776 14.3857C18.4428 14.1787 18.3898 13.9752 18.3193 13.7774Z" fill="#CFC7CA"/>
          </Svg>
        <TextInput
          style={styles.input}
          placeholder=" TELEPHONE"
          placeholderTextColor="rgba(167, 152, 158, 0.55)"
        />
      </View>


      {/* ปุ่ม Register */}
      <TouchableOpacity style={styles.RegisterButton} onPress={handleRegisterPress}>
        <Text style={styles.RegisterButtonText}>Register</Text>
      </TouchableOpacity>

      {/* ข้อความ ALREADY HAVE ON ACCOUNT? LOGIN */}
      <TouchableOpacity onPress={handleLogin}>
        <Text style={styles.Login}>ALREADY HAVE ON ACCOUNT? LOGIN</Text>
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
    flexDirection: 'row', // ให้โลโก้และข้อความอยู่ข้างๆ กัน
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: -220,
    marginBottom: 80,
    marginLeft: 160,
  },
  logo1: {
    width: 120,
    height: 120,
    marginRight: 10, // ระยะห่างระหว่างโลโก้และข้อความ
    transform: [{ rotate: '-20deg' }],
    position: 'relative',
    top: -35, // ขยับขึ้นมานิดหน่อย
  },
  logo2: {
    width: 100,
    height: 100,
    marginRight: 10, // ระยะห่างระหว่างโลโก้และข้อความ
    transform: [{ rotate: '20deg' }],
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
  RegisterButton: {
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
    marginTop: 150,
    marginBottom: -200,
  },
  RegisterButtonText: {
    color: '#FAF9F6',
    fontSize: 20,
    fontFamily: 'Unica One',
    fontWeight: '400',
    wordWrap: 'break-word',
  },
  Login: {
    color: '#F875AA',
    fontSize: 12,
    fontFamily: 'Vina Sans',
    fontWeight: '400',
    textDecorationLine: 'underline',
    alignSelf: 'center',
    marginTop: 220,
    marginBottom: -200,
  },
  registerText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#F875AA',
    marginBottom: 7, // เพิ่มระยะห่างระหว่างโลโก้กับข้อความ
    marginLeft: -185,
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
  back: {
    position: "absolute",
    top: 40,
    left: 10,
    width: 40, // ปรับขนาดตามต้องการ
    height: 40,
    resizeMode: "contain",
  },
});

export default RegisterScreen;
