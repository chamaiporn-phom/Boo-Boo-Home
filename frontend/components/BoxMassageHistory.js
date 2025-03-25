import React from 'react';
import { View, Text, Image } from 'react-native';
import styles from '../styles/historyStyles';

const BoxMassageHistory = ({ name, date, time, imageSource, index }) => {
  // กำหนดสีของกล่องที่สลับไปมา
  const boxColors = ['#F0F2F5', '#F9EDEF']; 
  const randomColor = boxColors[index % 2];  

  return (
    <View style={[styles.boxContainer, { backgroundColor: randomColor }]}>
      <View style={styles.imageContainer}>
        <Image
          source={imageSource}  
          style={styles.profileImage}
        />
      </View>
      <View style={styles.textContainer}>
        <Text style={styles.nameText}>ชื่อ : {name}</Text>
        <Text style={styles.dateText}>วันที่เข้ารับบริการ {date}</Text>
        <Text style={styles.timeText}>เวลา {time}</Text>
      </View>
    </View>
  );
};

export default BoxMassageHistory;



