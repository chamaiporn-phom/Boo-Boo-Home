Button

import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';

const Button = ({ onPress, title, style }) => {
  return (
    <TouchableOpacity style={[styles.button, style]} onPress={onPress}>
      <Text style={styles.buttonText}>{title}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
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
    marginTop: 210,
    marginBottom: -230,
  },
  buttonText: {
    color: '#FAF9F6',
    fontSize: 20,
    fontFamily: 'Unica One',
    fontWeight: '400',
    wordWrap: 'break-word',
  },
});

export default Button;
