import React, {useState, useEffect, useContext} from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { PetContext } from '../Reservation';
import styles from '../styles/todolistStyles';


const ReservationList = ({ item, selectedService, setService, isTaxiService}) => {
  const {pet, setSelectedPet} = useContext(PetContext);

  console.log(selectedService)

  const handleSelectService = () => {
    if(isTaxiService){
      setService(item.name);
    }
    else {
      setService(item.name);
    }
  };


  return (
    <View style={[styles.list_box, selectedService === item.name && styles.selected_box]}>
        <TouchableOpacity onPress={handleSelectService}>
            <Text  style={[styles.list_text, selectedService === item.name && styles.selected_text]}>{item.name}</Text>
        </TouchableOpacity>

    </View>
    
  );
};

export default ReservationList;
