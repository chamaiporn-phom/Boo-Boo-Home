import React, { useEffect, useState } from 'react';
import { View, TouchableOpacity, ActivityIndicator } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import styles from '../styles/historyStyles';
import Header from '../components/Header';
import Navbar from '../components/Navbar';
import BoxMassageHistory from '../components/BoxMassageHistory';

const HistoryScreen = () => {
  const navigation = useNavigation();
  const [historyData, setHistoryData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const response = await fetch('http://10.0.2.2:3000/api/getBookingHistory');
        const data = await response.json();
        
        const formattedData = data.map((item, index) => ({
          name: item.pet_name,
          date: item.date,
          time: item.time,
          imageSource: item.pet_img ? { uri: item.pet_img } : require('../assets/default_pet.jpg'), 
          service: item.service_name,
          taxi: item.pettaxi_name,
          price: item.total_price,
          index: index % 2 
        }));

        setHistoryData(formattedData);
      } catch (error) {
        console.error('Error fetching history:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchHistory();
  }, []);

  const handleNavigate = (item) => {
    navigation.navigate('DetailHistory', item);
  };

  return (
    <View style={styles.container}>
      <Header />
      <Navbar />

      {loading ? (
        <ActivityIndicator size="large" color="#0000ff" />
      ) : (
        historyData.map((item, index) => (
          <TouchableOpacity key={index} onPress={() => handleNavigate(item)}>
            <BoxMassageHistory 
              name={item.name}
              date={item.date}
              time={item.time}
              imageSource={item.imageSource}
              index={item.index}
            />
          </TouchableOpacity>
        ))
      )}
    </View>
  );
};

export default HistoryScreen;
