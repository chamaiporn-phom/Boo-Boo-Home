import React from 'react';
import { TouchableOpacity, Text } from 'react-native';
import styles from '../styles/EditprofileStyles';

const LoginRegisButton = ({ text, backgroundColor, textColor, onPress }) => {
  return (
    <TouchableOpacity 
      style={[styles.buttonlogin, { backgroundColor }]} 
      onPress={onPress}  
      activeOpacity={0.7} 
    >
      <Text style={[styles.textlogin, { color: textColor }]}>{text}</Text>
    </TouchableOpacity>
  );
};
export default LoginRegisButton;