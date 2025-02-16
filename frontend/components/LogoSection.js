import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';

const LogoSection = () => {
  return (
    <View style={styles.logoContainer}>
      <Image
        source={require('../assets/logo.png')}
        style={styles.logo}
      />
      <View style={styles.textContainer}>
        <Text style={styles.textOne}>WELCOME TO</Text>
        <Text style={styles.textTwo}>BOO BOO HOME</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  logoContainer: {
    position: 'absolute', 
    top: 150,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  logo: {
    width: 100,
    height: 100,
    marginRight: 10,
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
});

export default LogoSection;
