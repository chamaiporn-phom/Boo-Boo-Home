import React, { useState, useContext} from 'react';
import {View, Text, TouchableOpacity, Modal} from "react-native";
import DatePicker from 'react-native-modern-datepicker';
import { PetContext } from '../screen/Reservation';
import styles from '../styles/datepickerStyles';

const Datepicker = ({}) => {
    const [open,setOpen]= useState(false)
    const { date, setDate } = useContext(PetContext); 
    console.log(open)
    function handleChange (porpsDate){
        setDate(porpsDate)
        setOpen(false)

    };
    function cleardate (){
        setDate(null)
        setOpen(false)

    };

    return(
        <View>
            <TouchableOpacity onPress={() => setOpen(true)}>
                <View style={[styles.listcontainer, date && styles.selected_box]}>
                <Text style={[styles.list_text, date && styles.selected_text]}>
                    {date === null && 'เลือกวันที่ต้องการ'}
                    {date && date}
                </Text>
                </View>
            </TouchableOpacity>
            <Modal
            animationType='slide'
            visible={open}
            transparent={true}
            >
                <View style={styles.modalBackground}>
                    <View style={styles.modalContainer}>
                        <TouchableOpacity onPress={() => cleardate()}>
                            <Text style={styles.backButton}>X</Text>
                        </TouchableOpacity>
                        <DatePicker
                        options={{format: "DD-MM-YYYY"}}
                        mode='calendar'
                        current={date}
                        selected={date}
                        onDateChange={handleChange}
                        minimumDate={new Date(new Date().setDate(new Date().getDate() + 1)).toISOString().split("T")[0]}
                        maximumDate={new Date(new Date().setDate(new Date().getDate() + 14)).toISOString().split("T")[0]}
                        />
                    </View>
                </View>
            </Modal>
        </View>
    );
};
export default Datepicker;