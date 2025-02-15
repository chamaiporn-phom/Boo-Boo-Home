import React, { useState,useEffect } from 'react';
import {View} from "react-native";
import DropDownPicker from 'react-native-dropdown-picker';
import styles from '../styles/dropdownStyles';


const Dropdown = ({ insertValue }) => {
    const [open, setOpen] = useState(false);
    const [value, setValue] = useState();
    const [newvalue, setNewValue] = useState(null);
    const remoteItems =[
        {key:1, name: 'น้องน้ำขิง', weight:27 },
        {key:2, name: 'น้องโมจิ', weight: 50 },
        {key:3, name: 'น้องปาท่องโก๋', weight: 10 },
        {key:4, name: 'น้องน้ำเต้าหู้', weight: 15 },
        {key:5, name: 'น้องดำ', weight: 30 }
        ];
    
        const items = remoteItems.map(pet => ({ label: pet.name, value: pet.key }));

        useEffect(()=>{
            insertValue(remoteItems.find(pet => pet.key === value))
        },[value])

    return(
        <View>
            <DropDownPicker 
                open={open}
                value={value}
                items={items}
                setOpen={setOpen}
                setValue={setValue}
                placeholder="กรุณาเลือกเลี้ยง"
                style={styles.dropdown}
                placeholderStyle={{color:"black", fontWeight: "normal"}}
                dropDownContainerStyle= {styles.dropDownContainer}
                arrowIconStyle={styles.arrowIconStyle}
                textStyle={styles.textStyle}
            />

        </View>
    );

};
export default Dropdown;

