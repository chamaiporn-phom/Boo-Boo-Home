import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import styles from '../styles/historyStyles';
import Header from '../components/Header';
import Navbar from '../components/Navbar';
import BoxMassageHistory from '../components/BoxMassageHistory';

const HistoryScreen = () => {
  const navigation = useNavigation();

  const historyData = [
    {
      name: "น้องเต้าหู้",
      date: "20 มกราคม 2568",
      time: "9.00 - 10.00 น.",
      imageSource: require('../assets/Taohu.png'),
      index: 0
    },
    {
      name: "น้องหมูปิ้ง",
      date: "21 มกราคม 2568",
      time: "10.00 - 11.00 น.",
      imageSource: require('../assets/image 12.png'),
      index: 1
    },
    {
      name: "น้องขนมต้ม",
      date: "22 มกราคม 2568",
      time: "14.00 - 15.00 น.",
      imageSource: require('../assets/image 14.png'),
      index: 0
    }
  ];

  // ฟังก์ชันนำทางไปที่หน้า DetailHistory
  const handleNavigate = (name,imageSource,date,time) => {
    navigation.navigate('DetailHistory', { name, imageSource, date, time });
  };

  return (
    <View style={styles.container}>
      <Header />
      <Navbar />
      
      {/* Loop สร้าง Box สำหรับแต่ละข้อมูล */}
      {historyData.map((item, index) => (
        <TouchableOpacity 
          key={index}  // ใช้ index เพื่อแยกแต่ละอัน
          onPress={() => handleNavigate(item.name, item.imageSource, item.date, item.time)} // ส่งชื่อไปที่ DetailHistory
        >
          <BoxMassageHistory 
            name={item.name}
            date={item.date}
            time={item.time}
            imageSource={item.imageSource}
            index={item.index} // สีที่สลับตาม index
          />
        </TouchableOpacity>
      ))}
    </View>
  );
};

export default HistoryScreen;
