import React from 'react';
import { View, Text, Image } from 'react-native';
import styles from '../styles/historyStyles';
import Header from '../components/Header';
import Navbar from '../components/Navbar';

const DetailHistoryScreen = ({ route }) => {
  const { name, imageSource, date, time } = route.params;

  return (
    <View style={styles.container}>
      <Header />
      <Navbar />

      {/* การ์ดรายละเอียด */}
      <View style={styles.cardContainer}>
        <Text style={styles.cardTitle}>ประวัติการจอง :</Text>

        {/* รูปภาพสัตว์เลี้ยง */}
        <Image source={JSON.parse(imageSource)} style={styles.cardImage} />

        <Text style={styles.cardName}>{name}</Text>
        <Text style={styles.cardType}>ประเภท : อาบน้ำ, ตัดขน, ว่ายน้ำ</Text>
        <Text style={styles.cardTaxi}>pettaxi : เรียกรถรับส่ง</Text>

        {/* ข้อมูลวันที่และเวลา */}
        <View style={styles.infoContainer}>
          <View style={styles.infoItem}>
            <Image source={require('../assets/solar_calendar-bold.png')} style={styles.cardIcon} />
            <Text style={styles.cardText}>{date}</Text>
          </View>

          <View style={styles.infoItem}>
            <Image source={require('../assets/tabler_clock-filled.png')} style={styles.cardIcon} />
            <Text style={styles.cardText}>{time}</Text>
          </View>
        </View>

        {/* 🔹 "ราคาทั้งหมด" 🔹 */}
        <View style={styles.priceRow}>
          <Text style={styles.priceText}>ราคาทั้งหมด :</Text>
          <View style={styles.priceBox}>
            <Text style={styles.priceAmount}>2,000</Text>
          </View>
          <Text style={styles.priceText}>บาท</Text>
        </View>

        {/* 🔹 "สถานะการจ่ายเงิน" + ไอคอน 🔹 */}
        <View style={styles.paymentRow}>
          <Text style={styles.paymentText}>สถานะการจ่ายเงิน :</Text>
          <Image source={require('../assets/fluent-mdl2_completed-solid.png')} style={styles.paymentIcon} />
        </View>
      </View>
    </View>
  );
};

export default DetailHistoryScreen;
