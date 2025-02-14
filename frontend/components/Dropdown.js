import React, { useState } from 'react';
import {View} from "react-native";
import DropDownPicker from 'react-native-dropdown-picker';
import styles from '../styles/dropdownStyles';


const Dropdown = ({ onSelect }) => {
    const [open, setOpen] = useState(false);
    const [value, setValue] = useState();
    const remoteItems =[
        {key:1, name: 'น้องน้ำขิง', weight:27 },
        {key:2, name: 'น้องโมจิ', weight: 50 },
        {key:3, name: 'น้องปาท่องโก๋', weight: 10 },
        {key:4, name: 'น้องน้ำเต้าหู้', weight: 15 },
        {key:5, name: 'น้องดำ', weight: 30 }
        ];
    
    const [items, setItems] = useState([
        { label: 'Item 1', value: '1' },
        { label: 'Item 2', value: '2' },
        { label: 'Item 3', value: '3' },
        { label: 'Item 4', value: '4' },
        { label: 'Item 5', value: '5' },
        { label: 'Item 6', value: '6' },
        { label: 'Item 7', value: '7' },
        { label: 'Item 8', value: '8' },
    ]);
        
    
    
        //const handleValueChange = (selectedValue) => {
            //setValue(selectedValue);
            //const selectedPet = petlist.find(p => p.key === value);
            //console.log(setValue)
            //onSelect(selectedPet);

        //};

    return(
        <View>
            <DropDownPicker 
                open={open}
                value={value}
                items={items}
                setOpen={setOpen}
                setValue={setValue}
                setItems={setItems}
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

