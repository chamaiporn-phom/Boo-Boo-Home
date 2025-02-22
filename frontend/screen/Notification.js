import React from 'react';
import { View, Text, Image } from 'react-native';
import styles from '../styles/notiStyles';
import Header from '../components/Header';
import Navbar from '../components/Navbar';

const NotificationScreen = () => {
  // ข้อมูลสำหรับการแสดงผลการแจ้งเตือน
  const notifications = [
    { id: 1, text: "Jaydon Saris ได้กดถูกใจต่อโพสต์ของคุณ", time: "3 ชั่วโมงที่ผ่านมา" },
    { id: 2, text: "Alice Lee ได้แสดงความคิดเห็นต่อโพสต์ของคุณ", time: "5 ชั่วโมงที่ผ่านมา" },
    { id: 3, text: "John Doe ได้แชร์โพสต์ของคุณ", time: "10 ชั่วโมงที่ผ่านมา" },
    // เพิ่มข้อมูลการแจ้งเตือนที่ต้องการ
  ];

  return (
    <View style={styles.container}>
      <Header/>
      <Navbar/>
      {/* สร้างหลายกล่องของการแจ้งเตือน */}
      {notifications.map((notification, index) => (
        <View
          key={notification.id}
          style={[
            styles.notificationBox,
            { backgroundColor: index % 2 === 0 ? 'rgba(182, 201, 240, 0.15)' : 'rgba(240, 182, 201, 0.15)' }, // สลับสีฟ้าและชมพู
          ]}
        >
          <View style={styles.messageContainer}>
            <Image
              source={require('../assets/Ellipse 12.png')} // ใส่ที่อยู่รูปภาพที่ต้องการ
              style={styles.profileImage}
            />
            <Text style={styles.username}>{notification.text}</Text>
          </View>

          <Text style={styles.time}>{notification.time}</Text>
        </View>
      ))}
    </View>
  );
};

export default NotificationScreen;
