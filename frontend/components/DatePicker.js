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
                <View style={styles.listcontainer}>
                <Text style={styles.list_text}>
                    {date === null && 'วันเวลาที่ต้องการ'}
                    {date && date}
                </Text>
                </View>
            </TouchableOpacity>
            <Modal
            animationType='slide'
            visible={open}
            >
                <View>
                    <TouchableOpacity onPress={() => cleardate()}>
                        <Text style={styles.list_text}>ย้อนกลับ</Text>
                    </TouchableOpacity>
                    <View>
                        <DatePicker
                        mode='calendar'
                        selected={date}
                        onDateChange={handleChange}
                        minimumDate={new Date().toISOString().split("T")[0]}
                        />
                    </View>
                </View>
            </Modal>
        </View>
    );
};
export default Datepicker;