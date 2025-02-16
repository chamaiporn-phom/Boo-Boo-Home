import React from 'react';
import { View, Image, StyleSheet } from 'react-native';
import Svg, { Path, Defs, LinearGradient, Stop } from 'react-native-svg';

const ProfileImage2 = () => {
  return (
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
  );
};

const styles = StyleSheet.create({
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
});

export default ProfileImage2;
