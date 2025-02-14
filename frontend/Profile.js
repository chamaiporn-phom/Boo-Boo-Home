import React from 'react';
import { useNavigation } from '@react-navigation/native';
import { View, Text, TouchableOpacity } from 'react-native';
import styles from './styles/homeStyles';
import ComProfile from './components/ComProfile';

const buttons = [
  { title: 'ประวัติการจอง', color: '#F875AA', screen: 'History' },
  { title: 'EditProfile', color: '#98B9ED', screen: 'EditProfile' },
  { title: 'LOGOUT', color: '#B8DFF8', screen: 'Register' },
];

const ProfileScreen = () => {
  const navigation = useNavigation();
  return (
    <View style={styles.container}>
      {/* <View style={styles.boxMenu}>
        {buttons.map((btn, index) => (
          <View key={index} style={styles.button}>
            <TouchableOpacity
              style={[styles.reservation, { backgroundColor: btn.color }]}
              onPress={() => navigation.navigate(btn.screen)}
            >
              <Text style={styles.Text}>{btn.title}</Text>
            </TouchableOpacity>
          </View>
        ))}
      </View>
      <View>
      
      </View> */}
      <ComProfile />
    </View>
  );
};

export default ProfileScreen;