import React from 'react';
import { Text, View } from 'react-native';
import styles from '../styles/EditprofileStyles';

const ProfileText = ({ label, value }) => {
  return (
    <View style={styles.inputContainer}>
      <Text style={styles.label}>{label}:</Text>
      <Text style={styles.text}>{value}</Text>
    </View>
  );
};

export default ProfileText;
