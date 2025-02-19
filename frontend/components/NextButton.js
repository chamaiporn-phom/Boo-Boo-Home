import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity } from "react-native";
import styles from '../styles/nextbuttonStyles';

const NextButton = ({step, pet, title, setStep, updateState}) => {  

    
    const handleButtonPress = () => {
        if(title == "ถัดไป" && pet){
            setStep(step+1)
            updateState(1)
        }
        else if(title == "ย้อนกลับ" && step != 1){
            console.log(step)
            setStep(step-1)
        }
        }

    return (
        <View style={styles.button_container}>
            <TouchableOpacity onPress={handleButtonPress} >
                <Text style={styles.button_text}>{title}</Text>
            </TouchableOpacity>
        </View>
    );
};

export default NextButton;
