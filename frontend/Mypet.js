import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import Svg, { Path, G, Mask, ClipPath, Rect, Defs, LinearGradient, Stop } from 'react-native-svg';
import { useNavigation } from '@react-navigation/native';

const Adddetail = () => {
  const navigation = useNavigation();
  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('Addpet')}>
        <View style={styles.iconWrapper}>
          <Svg width={20} height={20} viewBox="0 0 20 20" fill="none">
            <G clipPath="url(#clip0_280_324)">
              <Mask id="mask0_280_324" x={0} y={0} width={20} height={20}>
                <Path
                  d="M10 18.3334C14.6025 18.3334 18.3333 14.6026 18.3333 10.0001C18.3333 5.39758 14.6025 1.66675 10 1.66675C5.3975 1.66675 1.66666 5.39758 1.66666 10.0001C1.66666 14.6026 5.3975 18.3334 10 18.3334Z"
                  fill="white"
                  stroke="white"
                  strokeWidth={2}
                  strokeLinejoin="round"
                />
                <Path
                  d="M10 6.66675V13.3334M6.66666 10.0001H13.3333"
                  stroke="black"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </Mask>
              <G mask="url(#mask0_280_324)">
                <Rect width={20} height={20} fill="white" />
              </G>
            </G>
            <ClipPath id="clip0_280_324">
              <Rect width={20} height={20} fill="white" />
            </ClipPath>
          </Svg>
        </View>
        <Text style={styles.buttonText}>[เพิ่มข้อมูลสัตว์เลี้ยง]</Text>
      </TouchableOpacity>

      <View style={styles.card}>
      <TouchableOpacity style={styles.iconContainer} onPress={() => { /* ใส่ฟังก์ชันที่ต้องการเมื่อคลิก */ }}>
        <Svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <Path 
            fillRule="evenodd" 
            clipRule="evenodd" 
            d="M11.32 6.17603H5C3.895 6.17603 3 7.12502 3 8.29402V18.882C3 20.052 3.895 21 5 21H16C17.105 21 18 20.052 18 18.882V11.132L14.086 15.276C13.7442 15.6415 13.2991 15.8941 12.81 16L10.129 16.568C8.379 16.938 6.837 15.305 7.187 13.453L7.723 10.614C7.82 10.102 8.058 9.63103 8.407 9.26203L11.32 6.17603Z" 
            fill="#005792"
          />
          <Path 
            fillRule="evenodd" 
            clipRule="evenodd" 
            d="M19.846 4.31802C19.7449 4.06205 19.5967 3.82732 19.409 3.62602C19.2245 3.42915 19.002 3.27165 18.755 3.16302C18.5117 3.05615 18.2488 3.00098 17.983 3.00098C17.7172 3.00098 17.4543 3.05615 17.211 3.16302C16.964 3.27165 16.7415 3.42915 16.557 3.62602L16.011 4.20402L18.863 7.22402L19.409 6.64502C19.5986 6.44524 19.7471 6.21011 19.846 5.95302C20.052 5.42749 20.052 4.84355 19.846 4.31802ZM17.45 8.72102L14.597 5.70002L9.82 10.76C9.74953 10.8351 9.70199 10.9288 9.683 11.03L9.14701 13.87C9.07701 14.24 9.386 14.566 9.735 14.492L12.417 13.925C12.5146 13.9033 12.6034 13.8528 12.672 13.78L17.45 8.72102Z" 
            fill="#005792"
          />
        </Svg>
      </TouchableOpacity>

        <View style={styles.profileDetails}>
          <Svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
            <Path d="M17.281 4.71912C17.2456 3.96612 16.932 3.25305 16.401 2.71803C16.1178 2.43175 15.7809 2.20426 15.4095 2.04865C15.0381 1.89304 14.6397 1.81237 14.237 1.81129C13.8344 1.81021 13.4354 1.88873 13.0632 2.04234C12.691 2.19595 12.3529 2.42162 12.0682 2.70637C11.7835 2.99112 11.5579 3.32934 11.4043 3.70158C11.2508 4.07383 11.1724 4.47274 11.1735 4.8754C11.1747 5.27806 11.2555 5.67651 11.4112 6.04786C11.5668 6.4192 11.7944 6.7561 12.0807 7.0392L7.04 12.0809C6.7569 11.7945 6.42 11.567 6.04866 11.4113C5.67731 11.2556 5.27886 11.1748 4.8762 11.1737C4.47354 11.1725 4.07463 11.2509 3.70239 11.4045C3.33015 11.558 2.99193 11.7836 2.70717 12.0683C2.42242 12.353 2.19675 12.6911 2.04314 13.0634C1.88953 13.4356 1.81101 13.8345 1.81209 14.2371C1.81318 14.6398 1.89384 15.0383 2.04945 15.4096C2.20506 15.781 2.43255 16.118 2.71883 16.4011C3.27433 16.9566 3.993 17.2426 4.71992 17.2811C4.75842 18.008 5.04442 18.7258 5.59992 19.2822C5.88307 19.5685 6.22003 19.796 6.5914 19.9516C6.96278 20.1072 7.36125 20.1879 7.76391 20.1889C8.16657 20.19 8.56547 20.1115 8.93767 19.9579C9.30988 19.8043 9.64805 19.5786 9.93275 19.2939C10.2174 19.0091 10.443 18.6709 10.5966 18.2986C10.7501 17.9264 10.8285 17.5275 10.8274 17.1248C10.8262 16.7222 10.7454 16.3237 10.5898 15.9524C10.4341 15.581 10.2065 15.2441 9.92017 14.961L14.9609 9.92028C15.244 10.2066 15.5809 10.4342 15.9523 10.5899C16.3236 10.7456 16.7221 10.8263 17.1247 10.8275C17.5274 10.8287 17.9263 10.7502 18.2985 10.5967C18.6708 10.4432 19.009 10.2176 19.2937 9.93286C19.5785 9.64817 19.8042 9.31 19.9578 8.93779C20.1114 8.56558 20.1899 8.16668 20.1888 7.76402C20.1877 7.36136 20.1071 6.96289 19.9515 6.59152C19.7959 6.22014 19.5684 5.88319 19.2821 5.60003C18.7482 5.06718 18.0345 4.753 17.281 4.71912Z" fill="#98B9ED"/>
            <Text style={styles.name}>     น้องน้ำเต้าหู้</Text>
          </Svg>
          <Text style={styles.info}>เพศ : หญิง</Text>
          <Text style={styles.info}>อายุ : 2.5 ขวบ</Text>
          <Text style={styles.info}>น้ำหนัก : 3.1 กิโลกรัม</Text>
        </View>
        <View style={styles.imageContainer}>
          <Image style={styles.image} source={{uri: 'https://placehold.co/99x99'}} />
          <Svg width="111" height="111" viewBox="0 0 111 111" fill="none" xmlns="http://www.w3.org/2000/svg" style={styles.svgCircle}>
            <Defs>
              <LinearGradient id="paint0_linear_24_533" x1="55.5" y1="0" x2="55.5" y2="111" gradientUnits="userSpaceOnUse">
                <Stop stopColor="#F5ABC9" />
                <Stop offset="1" stopColor="#E93B81" />
              </LinearGradient>
            </Defs>
            <Path fillRule="evenodd" clipRule="evenodd" d="M55.5 111C86.1518 111 111 86.1518 111 55.5C111 24.8482 86.1518 0 55.5 0C24.8482 0 0 24.8482 0 55.5C0 86.1518 24.8482 111 55.5 111ZM55.5 107.495C84.216 107.495 107.495 84.2159 107.495 55.5C107.495 26.7841 84.216 3.50526 55.5 3.50526C26.7841 3.50526 3.50531 26.7841 3.50531 55.5C3.50531 84.2159 26.7841 107.495 55.5 107.495Z" fill="url(#paint0_linear_24_533)" />
          </Svg>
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
  },
  iconWrapper: {
    marginRight: 10,
  },
  buttonText: {
    color: "white",
    fontSize: 20,
  },
  card: {
    width: 382,
    height: 160, // ปรับให้สูงขึ้นเพื่อให้ content ไม่เบียดกัน
    position: 'absolute',
    top: 150, // เพิ่มระยะจากบน
    backgroundColor: '#FFF6F6',
    borderRadius: 10,
    shadowColor: 'black',
    shadowOffset: { width: 4, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    boxShadow: '0px 5px 4px rgba(0, 0, 0, 0.25)',
    marginBottom: -10,
  },
  profileDetails: {
    width: 154,
    height: 90,
    position: 'absolute',
    left: 135,
    top: 17,
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
    gap: 8,
  },
  name: {
    width: 124,
    color: '#98B9ED',
    fontSize: 20,
    fontFamily: 'Unica One',
    fontWeight: '400',
    wordWrap: 'break-word',
    marginBottom: -10,
  },
  info: {
    width: 150,
    color: '#A7989E',
    fontSize: 15,
    fontFamily: 'Unica One',
    fontWeight: '400',
    wordWrap: 'break-word',
  },
  imageContainer: {
    width: 111,
    height: 111,
    padding: 6,
    position: 'absolute',
    left: 6,
    top: 20,
    justifyContent: 'flex-start',
    alignItems: 'center',
    gap: 10,
  },
  image: {
    width: 99,
    height: 99,
    borderRadius: 49.5,
  },
  svgCircle: {
    position: 'absolute',
    left: 0,
    top: 0,
  },
  iconContainer: {
    position: 'absolute',
    top: 5,
    right: 5,
  },
});

export default Adddetail;
