import React from 'react';
import { View, Text } from 'react-native';
import styles from './styles/commuStyles';
import Header from './components/Header';

const CommunityScreen = () => {
  return (
    <View style={styles.container}>
      <Header title={"ชุมชนคนรักสัตว์"} />
    </View>
  );
};

export default CommunityScreen;