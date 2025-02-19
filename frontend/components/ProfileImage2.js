// ProfileImage2.js
import React from 'react';
import { Image, StyleSheet } from 'react-native';

const ProfileImage2 = () => {
  return (
    <Image
      source={{ uri: 'https://example.com/path-to-image.jpg' }}  // หรือใช้ไฟล์ในเครื่อง
      style={styles.image}
    />
  );
};

const styles = StyleSheet.create({
  image: {
    width: 100,
    height: 100,
    borderRadius: 50, // เปลี่ยนขนาดและรูปทรงตามที่ต้องการ
  },
});

export default ProfileImage2;
