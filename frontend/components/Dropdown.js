import React, { useState, useContext } from 'react';
import { View } from 'react-native';
import { useFocusEffect } from '@react-navigation/native'; // เพิ่ม useFocusEffect
import { PetContext } from '../screen/Reservation';
import DropDownPicker from 'react-native-dropdown-picker';
import styles from '../styles/dropdownStyles';
import axios from 'axios';

const Dropdown = ({}) => {
    const [open, setOpen] = useState(false);
    const [value, setValue] = useState(null);
    const [items, setItems] = useState([]);
    const [petData, setPetData] = useState([]);
    const { setSelectedPet } = useContext(PetContext);

    // ใช้ useFocusEffect เพื่อ fetch ข้อมูลทุกครั้งที่หน้าจอถูกโฟกัส
    useFocusEffect(
        React.useCallback(() => {
            const fetchPets = async () => {
                try {
                    const response = await axios.get('http://10.0.2.2:3000/api/getPetOfUser');
                    // console.log('Response data:', response.data);

                    // ตรวจสอบว่ามี petProfiles ใน response.data หรือไม่
                    if (response.data && response.data.petProfiles && Array.isArray(response.data.petProfiles)) {
                        const petItems = response.data.petProfiles.map(pet => ({
                            label: pet.name,
                            value: pet.pet_id,
                        }));
                        setItems(petItems);
                        setPetData(response.data.petProfiles); // เก็บข้อมูลสัตว์เลี้ยงทั้งหมด
                    } else {
                        console.log('No petProfiles found in response');
                        setItems([]);
                        setPetData([]);
                        setSelectedPet("None");
                    }
                } catch (error) {
                    console.error('Error fetching pets:', error);
                    setItems([]);
                    setPetData([]);
                }
            };

            fetchPets();

            // Cleanup function (ถ้าต้องการ)
            return () => {
                // คุณสามารถเพิ่มการ cleanup ได้ที่นี่ถ้าต้องการ
            };
        }, []) // dependency array ว่าง เพื่อให้ fetch ทำงานทุกครั้งที่โฟกัส
    );

    const handleSelectPet = (item) => {
        const selectedPetData = petData.find(pet => pet.pet_id === item.value);
        if (selectedPetData) {
            setSelectedPet(selectedPetData);
        }
    };

    return (
        <View>
            <DropDownPicker 
                open={open}
                value={value}
                items={items}
                setOpen={setOpen}
                setValue={setValue}
                onSelectItem={handleSelectPet}
                placeholder="กรุณาเลือกสัตว์เลี้ยง"
                style={styles.dropdown}
                placeholderStyle={{ color: '#A7989E', fontWeight: 'normal' }}
                dropDownContainerStyle={styles.dropDownContainer}
                arrowIconStyle={styles.arrowIconStyle}
                textStyle={styles.textStyle}
            />
        </View>
    );
};

export default Dropdown;