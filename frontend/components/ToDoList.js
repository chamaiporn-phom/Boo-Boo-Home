import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import styles from '../styles/todolistStyles';


const ReservationList = ({item}) => {

  return (
    <View style={styles.list_box}>
        <TouchableOpacity>
            <Text style={styles.list_text}>{item.name}</Text>
        </TouchableOpacity>
    </View>
  );
};

export default ReservationList;
