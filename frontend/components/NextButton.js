import React, { useState, useContext } from 'react';
import { useNavigation } from '@react-navigation/native';
import { View, Text, TouchableOpacity } from "react-native";
import { PetContext } from '../screen/Reservation';
import styles from '../styles/nextbuttonStyles';

const NextButton = ({step, memory, title, setStep, insertReservationInfo}) => { 

    const {reservationInfo, setInfo} = useContext(PetContext);
    const [nextBt, setNextBt] = useState(true); 
    const handleButtonPress = () => {
        if((title == "ถัดไป" || title == "ยืนยัน")  && (memory || step == 4)){
            if(step == 4){
                setStep(step+1)
                insertReservationInfo("Create")
            }
            else{
                setStep(step+1)
                setInfo(memory)
                insertReservationInfo(memory)
            }
        }
        else if(title == "ย้อนกลับ" && step != 1){
            //console.log(step)
            setStep(step-1)
        }
        }

    return (
        <View style={[styles.button_container,!memory && step !== 4 && styles.disabledButton, title==='ย้อนกลับ' && styles.button_container]}>
            <TouchableOpacity onPress={handleButtonPress} >
                <Text style={styles.button_text}>{title}</Text>
            </TouchableOpacity>
        </View>
    );
};

const AddPetButton = ({pet,title}) =>{

    const navigation = useNavigation();

    const handleButtonPress = () => {
            navigation.navigate('AddpetMore');
        }

    return (
        <View style={[styles.button_container,{backgroundColor: '#F875AA'}]}>
            <TouchableOpacity onPress={handleButtonPress} >
                <Text style={styles.button_text}>{title}</Text>
            </TouchableOpacity>
        </View>
    );
};

export {NextButton, AddPetButton};
