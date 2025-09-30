import React from 'react';
import { View, Text, TextInput } from 'react-native';
import styles from '../styles/EditprofileStyles';


const ProfileInput = ({ label, value, onChangeText, keyboardType = 'default', inputStyle }) => {
    return (
        <View style={styles.inputContainer}>
            <Text style={styles.label}>{label} :</Text>
            <TextInput 
                style={{ ...styles.input, ...inputStyle }} 
                value={value} 
                onChangeText={onChangeText} 
                keyboardType={keyboardType} 
            />
        </View>
    );
};

export default ProfileInput;