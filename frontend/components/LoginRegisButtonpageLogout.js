import React from 'react';
import { TouchableOpacity, Text } from 'react-native';
import styles from '../styles/EditprofileStyles';

const LoginRegisButton = ({ text, backgroundColor, textColor, onPress }) => {
  return (
    <TouchableOpacity 
      style={[styles.buttonlogin, { backgroundColor }]} 
      onPress={onPress}  // ✅ onPress ถูกต้อง
      activeOpacity={0.7} // ✅ เพิ่ม Feedback เมื่อกดปุ่ม
    >
      <Text style={[styles.textlogin, { color: textColor }]}>{text}</Text>
    </TouchableOpacity>
  );
};
export default LoginRegisButton;