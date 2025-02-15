import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import Svg, { Path, Defs, LinearGradient, Stop } from 'react-native-svg';
import { useNavigation } from '@react-navigation/native';

const Savedetail = () => {
  const navigation = useNavigation();
  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('Addpet')}>
        <Text style={styles.buttonText}>บันทึกข้อมูล</Text>
      </TouchableOpacity>

      <View style={styles.card}>

        <View style={{ width: 382, height: 339, position: 'relative' }}>
          <View style={styles.cardBackground} />
          <View style={styles.profileImageContainer}>
            <Image style={styles.profileImage} source={{ uri: 'https://placehold.co/99x99' }} />
            <View style={styles.svgCircleBackground}>
              <Svg width="111" height="111" viewBox="0 0 111 111" fill="none" xmlns="http://www.w3.org/2000/svg">
                <Path fillRule="evenodd" clipRule="evenodd" d="M55.5 111C86.1518 111 111 86.1518 111 55.5C111 24.8482 86.1518 0 55.5 0C24.8482 0 0 24.8482 0 55.5C0 86.1518 24.8482 111 55.5 111ZM55.5 107.495C84.216 107.495 107.495 84.2159 107.495 55.5C107.495 26.7841 84.216 3.50526 55.5 3.50526C26.7841 3.50526 3.50531 26.7841 3.50531 55.5C3.50531 84.2159 26.7841 107.495 55.5 107.495Z" fill="url(#paint0_linear_4_874)" />
                <Defs>
                  <LinearGradient id="paint0_linear_4_874" x1="55.5" y1="0" x2="55.5" y2="111" gradientUnits="userSpaceOnUse">
                    <Stop offset="0" stopColor="#F5ABC9" />
                    <Stop offset="1" stopColor="#E93B81" />
                  </LinearGradient>
                </Defs>
              </Svg>
            </View>
          </View>

          <View style={styles.addIconContainer}>
            <Svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
              <Path d="M10 18.3334C14.6025 18.3334 18.3334 14.6026 18.3334 10.0001C18.3334 5.39758 14.6025 1.66675 10 1.66675C5.39752 1.66675 1.66669 5.39758 1.66669 10.0001C1.66669 14.6026 5.39752 18.3334 10 18.3334Z" fill="#005792" stroke="#005792" strokeWidth="2" strokeLinejoin="round" />
              <Path d="M10 6.66675V13.3334M6.66669 10.0001H13.3334" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </Svg>
          </View>

          <Text style={styles.nameLabel}>ชื่อ :</Text>
          <Text style={styles.genderLabel}>เพศ :</Text>
          <Text style={styles.ageLabel}>อายุ :</Text>
          <Text style={styles.ageUnit}>ขวบ</Text>
          <Text style={styles.weightLabel}>น้ำหนัก :</Text>
          <Text style={styles.weightUnit}>กิโลกรัม</Text>

          <View style={styles.foodBox}>
            <Text style={styles.foodText}>ขนมต้ม</Text>
          </View>

          <View style={styles.genderBox}>
            <Text style={styles.genderText}>ชาย</Text>
            <Svg width="24" height="25" viewBox="0 0 24 25" fill="none" xmlns="http://www.w3.org/2000/svg">
              <Path d="M7 10.5L12 15.5L17 10.5H7Z" fill="#98B9ED" />
            </Svg>
          </View>

          <View style={styles.ageBox}>
            <Text style={styles.ageText}>4.4</Text>
          </View>

          <View style={styles.weightBox}>
            <Text style={styles.weightText}>5.6</Text>
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  button: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#005792",
    width: 382,
    height: 36,
    borderRadius: 10,
    shadowColor: "black",
    shadowOffset: { width: 3, height: 5 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
    top: 60,
    boxShadow: '0px 5px 4px rgba(0, 0, 0, 0.25)',
  },
  buttonText: {
    color: "white",
    fontSize: 20,
  },
  card: {
    width: 382,
    height: 160, 
    position: 'absolute',
    top: 150, 
    backgroundColor: '#FFF6F6',
    borderRadius: 10,
    shadowColor: 'black',
    shadowOffset: { width: 4, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    boxShadow: '0px 5px 4px rgba(0, 0, 0, 0.25)',
    marginBottom: -10,
  },
  cardBackground: {
    width: 382,
    height: 339,
    position: 'absolute',
    backgroundColor: '#FFF6F6',
    shadowColor: '#000',
    shadowOpacity: 0.25,
    shadowOffset: { width: 4, height: 4 },
    borderRadius: 10,
    boxShadow: '0px 5px 4px rgba(0, 0, 0, 0.25)',
  },
  profileImageContainer: {
    width: 111,
    height: 111,
    padding: 6,
    position: 'absolute',
    left: 135,
    top: 10,
    justifyContent: 'flex-start',
    alignItems: 'center',
    gap: 10,
  },
  profileImage: {
    width: 99,
    height: 99,
    borderRadius: 49.5,
  },
  svgCircleBackground: {
    position: 'absolute',
    left: 0,
    top: 0,
  },
  addIconContainer: {
    position: 'absolute',
    left: 236,
    top: 16,
  },
  nameLabel: {
    position: 'absolute',
    left: 22,
    top: 145.5,
    color: '#98B9ED',
    fontSize: 20,
    fontFamily: 'Unica One',
    fontWeight: '400',
  },
  genderLabel: {
    position: 'absolute',
    left: 22,
    top: 190.5,
    color: '#98B9ED',
    fontSize: 20,
    fontFamily: 'Unica One',
    fontWeight: '400',
  },
  ageLabel: {
    position: 'absolute',
    left: 24,
    top: 235.5,
    color: '#98B9ED',
    fontSize: 20,
    fontFamily: 'Unica One',
    fontWeight: '400',
  },
  ageUnit: {
    position: 'absolute',
    left: 128,
    top: 236,
    color: '#98B9ED',
    fontSize: 20,
    fontFamily: 'Unica One',
    fontWeight: '400',
  },
  weightLabel: {
    position: 'absolute',
    left: 23,
    top: 281.5,
    color: '#98B9ED',
    fontSize: 20,
    fontFamily: 'Unica One',
    fontWeight: '400',
  },
  weightUnit: {
    position: 'absolute',
    left: 152,
    top: 282,
    color: '#98B9ED',
    fontSize: 20,
    fontFamily: 'Unica One',
    fontWeight: '400',
  },
  foodBox: {
    width: 296,
    height: 31,
    paddingLeft: 13,
    paddingRight: 13,
    paddingTop: 6,
    paddingBottom: 6,
    position: 'absolute',
    left: 63,
    top: 142,
    backgroundColor: '#E9F1FF',
    borderRadius: 10,
    justifyContent: 'flex-start',
    alignItems: 'center',
    flexDirection: 'row',
  },
  foodText: {
    color: '#A7989E',
    fontSize: 15,
    fontFamily: 'Unica One',
    fontWeight: '400',
  },
  genderBox: {
    width: 64,
    height: 31,
    paddingTop: 3,
    paddingBottom: 3,
    position: 'absolute',
    left: 71,
    top: 190,
    backgroundColor: '#E9F1FF',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
  },
  genderText: {
    color: '#A7989E',
    fontSize: 15,
    fontFamily: 'Unica One',
    fontWeight: '400',
  },
  ageBox: {
    width: 47,
    height: 31,
    paddingLeft: 8,
    paddingRight: 8,
    paddingTop: 6,
    paddingBottom: 6,
    position: 'absolute',
    left: 71,
    top: 232,
    backgroundColor: '#E9F1FF',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
  },
  ageText: {
    color: '#A7989E',
    fontSize: 15,
    fontFamily: 'Unica One',
    fontWeight: '400',
  },
  weightBox: {
    width: 46,
    height: 31,
    paddingLeft: 8,
    paddingRight: 8,
    paddingTop: 6,
    paddingBottom: 6,
    position: 'absolute',
    left: 98,
    top: 278,
    backgroundColor: '#E9F1FF',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
  },
  weightText: {
    color: '#A7989E',
    fontSize: 15,
    fontFamily: 'Unica One',
    fontWeight: '400',
  },
});

export default Savedetail;
