import React, {useState, useEffect, useContext} from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { PetContext } from '../screen/Reservation';
import styles from '../styles/todolistStyles';


const ReservationList = ({ item, selectedService, setService, isTaxiService, isTimeService}) => {
//const {pet, setSelectedPet} = useContext(PetContext);

  const handleSelectService = () => {
    if(isTaxiService){
      setService(itemType(item));
    }
    else {
      setService(itemType(item));
    }
  };

  const itemType = (item) => {
    return typeof item === 'object' && item !== null ? item.name : item;
  };
  
  return (
    <View style={[styles.list_box, selectedService === itemType(item) && styles.selected_box, isTimeService && styles.time_box]}>
        <TouchableOpacity onPress={handleSelectService}>
            <Text  style={[styles.list_text, selectedService === itemType(item) && styles.selected_text]}>{itemType(item)}</Text>
        </TouchableOpacity>

    </View>
    
  );
};

export default ReservationList;