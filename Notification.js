import React from 'react';
import { View, Text } from 'react-native';
import styles from './styles/notiStyles';

const NotificationScreen = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Notification Page</Text>
    </View>
  );
};

export default NotificationScreen;