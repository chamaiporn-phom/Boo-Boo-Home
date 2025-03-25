import React, { useState, useEffect } from 'react';
import { View, Text, Image, SafeAreaView, ScrollView, ActivityIndicator, Alert } from 'react-native';
import axios from 'axios';
import styles from '../styles/notiStyles';
import Header from '../components/Header';
import Navbar from '../components/Navbar';

const NotificationScreen = () => {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNotifications = async () => {
      try {
        const response = await axios.get('http://10.0.2.2:3000/api/notifications');
        setNotifications(response.data.notifications); // Receive notifications data from API
      } catch (error) {
        console.error('Error fetching notifications:', error);
        Alert.alert('Error', 'ไม่สามารถโหลดข้อมูลแจ้งเตือนได้');
      } finally {
        setLoading(false);
      }
    };

    fetchNotifications();
  }, []);

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <Header />
        <Navbar />
        <ActivityIndicator size="large" color="#0000ff" />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <Header />
      <Navbar />
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        {notifications.length > 0 ? (
          notifications.map((notification) => (
            <View key={notification.notification_id} style={styles.notificationItem}>
              <Image source={{ uri: notification.user_img }} style={styles.userImage} />
              <View style={styles.notificationText}>
                <Text style={styles.message}>{notification.message}</Text>
                <Text style={styles.timestamp}>{notification.created_at}</Text>
              </View>
            </View>
          ))
        ) : (
          <Text style={styles.noNotifications}>ไม่มีการแจ้งเตือน</Text>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

export default NotificationScreen;
