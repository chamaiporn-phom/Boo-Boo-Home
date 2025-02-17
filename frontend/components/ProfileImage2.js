// ProfileImage2.js
import React from 'react';
import { Image, StyleSheet } from 'react-native';

const ProfileImage = () => {
  return (
    <Image
      source={{ uri: 'https://example.com/profile-image.jpg' }} // Replace with the actual image URL
      style={styles.image}
    />
  );
};

const styles = StyleSheet.create({
  image: {
    width: 100,
    height: 100,
    borderRadius: 50,
  },
});

export default ProfileImage;
