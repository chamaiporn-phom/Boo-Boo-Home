import React, { useState, useEffect } from 'react';
import { View, Text, Image, TouchableOpacity, ActivityIndicator } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import styles from '../styles/historyStyles';
import Header from '../components/Header';
import Navbar from '../components/Navbar';
import { ModalCancelReserv, ModalNotCancelReserv } from '../components/ModalInfo';

const DetailHistoryScreen = ({ route }) => {
  const [isCancelled, setIsCancelled] = useState(false);
  const [loading, setLoading] = useState(false);
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [showNotCancelModal, setShowNotCancelModal] = useState(false);
  const [name, setName] = useState(route.params?.name);
  const [imageSource, setImageSource] = useState(route.params?.imageSource);
  const [date, setDate] = useState(route.params?.date);
  const [time, setTime] = useState(route.params?.time);
  const [service, setService] = useState(route.params?.service);
  const [taxi, setTaxi] = useState(route.params?.taxi);
  const [price, setPrice] = useState(route.params?.price);
  const [booking_id, setBookingId] = useState(route.params?.booking_id);


  useEffect(() => {
    const checkCancellationStatus = async () => {
      try {
        const cancelledStatus = await AsyncStorage.getItem(`cancelled_${booking_id}`);
        if (cancelledStatus === 'true') {
          setIsCancelled(true);
        }
      } catch (error) {
        console.log("Error loading cancellation status:", error);
      }
    };

    checkCancellationStatus();
  }, [booking_id]);

  const handleCancel = async () => {
    if (!booking_id) {
      setShowNotCancelModal(true);
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(`http://10.0.2.2:3000/api/cancelBooking/${booking_id}`, {
        method: 'POST',
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ booking_id })
      });

      const result = await response.json();
      console.log("API Response:", result);

      if (response.ok) {
        setIsCancelled(true);
        await AsyncStorage.setItem(`cancelled_${booking_id}`, 'true');
        setShowCancelModal(true);
      } else {
        setShowNotCancelModal(true);
      }
    } catch (error) {
      console.log("Error:", error);
      setShowNotCancelModal(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Header />
      <Navbar />

      <View style={styles.cardContainer}>
        <TouchableOpacity
          style={[styles.cancelButton, isCancelled && styles.disabledButton]}
          onPress={handleCancel}
          disabled={isCancelled}
        >
          {loading ? (
            <ActivityIndicator size="small" color="#fff" />
          ) : (
            <Text style={styles.cancelButtonText}>{isCancelled ? "ถูกยกเลิกแล้ว" : "ยกเลิก"}</Text>
          )}
        </TouchableOpacity>

        <Text style={styles.cardTitle}>ประวัติการจอง :</Text>
        <Image source={imageSource} style={styles.cardImage} />
        <Text style={styles.cardName}>{name}</Text>
        <Text style={styles.cardType}>ประเภท : {service}</Text>
        <Text style={styles.cardTaxi}>pettaxi : {taxi}</Text>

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

        <View style={styles.priceRow}>
          <Text style={styles.priceText}>ราคาทั้งหมด :</Text>
          <View style={styles.priceBox}>
            <Text style={styles.priceAmount}>{price}</Text>
          </View>
          <Text style={styles.priceText}>บาท</Text>
        </View>

        <View style={styles.paymentRow}>
          <Text style={styles.paymentText}>สถานะการจ่ายเงิน :</Text>
          <Image source={require('../assets/fluent-mdl2_completed-solid.png')} style={styles.paymentIcon} />
        </View>
      </View>

      <ModalCancelReserv visible={showCancelModal} onClose={() => setShowCancelModal(false)} />
      <ModalNotCancelReserv visible={showNotCancelModal} onClose={() => setShowNotCancelModal(false)} />
    </View>
  );
};

export default DetailHistoryScreen;
