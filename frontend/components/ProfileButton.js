import React from 'react';
import { TouchableOpacity, Text } from 'react-native';
import styles from '../styles/EditprofileStyles';

const ProfileButton = ({ title, onPress, style, textStyle }) => {
  return (
    <TouchableOpacity style={[styles.button, style]} onPress={onPress}>
      <Text style={textStyle}>{title}</Text>
    </TouchableOpacity>
  );
};

export default ProfileButton;
