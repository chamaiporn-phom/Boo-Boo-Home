import React from 'react';
import { View, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import SaveButton from './components/SaveButton';
import ProfileImage from './components/ProfileImage2';
import PetInfoBox from './components/PetInfoBox';

const Savedetail = () => {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <SaveButton onPress={() => navigation.navigate('Addpet')} />
      <View style={styles.card}>
        <ProfileImage />
        <PetInfoBox label="ชื่อ" value="ขนมต้ม" />
        <PetInfoBox label="เพศ" value="ชาย" />
        <PetInfoBox label="อายุ" value="4.4" unit="ขวบ" />
        <PetInfoBox label="น้ำหนัก" value="5.6" unit="กิโลกรัม" />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  card: {
    width: 382,
    height: 160, 
    position: 'absolute',
    top: 150, 
    backgroundColor: '#FFF6F6',
    borderRadius: 10,
    shadowColor: 'black',
    shadowOffset: { width: 4, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    boxShadow: '0px 5px 4px rgba(0, 0, 0, 0.25)',
    marginBottom: -10,
  },
});

export default Savedetail;
