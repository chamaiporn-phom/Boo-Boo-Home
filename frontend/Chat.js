import React from 'react';
import { View, Text } from 'react-native';
import styles from './styles/chatStyles';
import Header from './components/Header';

const ChatScreen = () => {
  return (
    <View style={styles.container}>
      <Header title={"ติดต่อเรา"} />
    </View>
  );
};

export default ChatScreen;