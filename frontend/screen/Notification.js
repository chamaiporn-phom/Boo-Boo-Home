import React, { useEffect, useState } from 'react';
import { useNavigation} from '@react-navigation/native';
import { View, Text, Image, FlatList, ActivityIndicator } from 'react-native';
import axios from 'axios';
import styles from '../styles/notiStyles';
import Header from '../components/Header';
import Navbar from '../components/Navbar';

const NotificationScreen = () => {
  const navigation = useNavigation();
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  const handleNotification = async () => {
    try {
      const response = await axios.get('http://10.0.2.2:3000/api/notifications');
      console.log('Response Data:', response.data);
      setNotifications(response.data.notifications);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching notifications:', error);
      setLoading(false);
    }
  };

  useEffect(() => {
    handleNotification();
  }, []);

  const renderItem = ({ item, index }) => (
    <View
      key={item.notification_id}
      style={[
        styles.notificationBox,
        { backgroundColor: index % 2 === 0 ? 'rgba(182, 201, 240, 0.15)' : 'rgba(240, 182, 201, 0.15)' },
      ]}
    >
      <View style={styles.messageContainer}>
        <Image
          source={{ uri: item.user_img || 'https://img5.pic.in.th/file/secure-sv1/businessman-character-avatar-isolated_24877-60111.jpg?fbclid=IwY2xjawJRT-FleHRuA2FlbQIxMAABHZlH0vFDmiG0FpFt18if3kwpB-JD516Fn92KOjyZw4MAqqSOPcTXz6eh0w_aem_zSR1BFGPZaZXI6cEEqPJOQ' }}
          style={styles.profileImage}
        />
        <Text style={styles.username}>{item.message}</Text>
      </View>

      <Text style={styles.time}>{item.created_at}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <Header title={"Notification"} />
      {loading ? (
        <ActivityIndicator size="large" color="#0000ff" style={{ marginTop: 20 }} />
      ) : (
        <FlatList
          data={notifications}
          renderItem={renderItem}
          keyExtractor={(item) => item.notification_id.toString()}
          contentContainerStyle={{ paddingTop: 130, paddingBottom:50 }}
        />
      )}

      <Navbar navigation={navigation} />
    </View>
  );
};

export default NotificationScreen;