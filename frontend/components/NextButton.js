import React, { useState } from 'react';
import { View, Text, TouchableOpacity } from "react-native";
import styles from '../styles/nextbuttonStyles';

const NextButton = ({setInfo, pet, setStep }) => {  

    //console.log("B",pet)
    const handleButtonPress = () => {
        if(pet){
            setStep(prevStep => prevStep + 1);  
            //setInfo(pet);
        }
    
        
    };

    return (
        <View style={styles.button_container}>
            <TouchableOpacity onPress={handleButtonPress} style={[styles.button, !pet ? styles.disabledButton : styles.enabledButton]} disabled={!pet}>
                <Text style={styles.buttonText}>ถัดไป</Text>
            </TouchableOpacity>
        </View>
    );
};

export default NextButton;
