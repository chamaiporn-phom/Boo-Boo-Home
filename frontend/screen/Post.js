// Post.js
import React, { useState } from 'react';
import { View, Text, Image, TouchableOpacity, TextInput } from 'react-native';
import { useNavigation } from '@react-navigation/native'; // นำเข้า useNavigation
import styles from '../styles/poststyles';
import { launchImageLibrary } from 'react-native-image-picker';
import Header from '../components/Header';

const Postscreen = () => {
  const [status, setStatus] = useState(''); // เก็บข้อความที่ผู้ใช้พิมพ์
  const [selectedImage, setSelectedImage] = useState(null); // เก็บภาพที่ผู้ใช้เลือก
  const navigation = useNavigation(); // ใช้ navigation

  const handleImagePick = () => {
    launchImageLibrary(
      {
        mediaType: 'photo',
        quality: 1,
      },
      (response) => {
        if (response.assets && response.assets.length > 0) {
          setSelectedImage(response.assets[0].uri); // เก็บ URI ของภาพที่เลือก
        } else {
          console.log('Image selection cancelled or failed');
        }
      }
    );
  };

  // ข้อมูลโพสต์ที่ต้องการส่งไปยัง CommunityScreen
  const postData = {
    username: "DEKMAI_D",
    postText: status,
    comments: 0,
    likes: 0,
  };

  const handlePostSubmit = () => {
    // เมื่อโพสต์เสร็จแล้ว ให้ไปที่หน้า CommunityScreen
    navigation.navigate('Community', { postData: postData });
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <Header/>
      <View style={styles.header}>
        <Image style={styles.avatar} source={require('../assets/Admin profile.png')} />
        <View style={styles.headerText}>
          <Text style={styles.username}>JOPINWZA007</Text>
        </View>
        <TouchableOpacity style={styles.button} onPress={handlePostSubmit}>
          <Text style={styles.buttonText}>โพสต์</Text>
        </TouchableOpacity>
      </View>

      {/* TextInput สำหรับข้อความ */}
      <TextInput
        style={styles.status}
        value={status}
        onChangeText={setStatus}
        multiline={true}
        placeholder="คุณกำลังคิดอะไรอยู่......"
      />

      <View style={styles.addPostContainer}>
        <Text style={styles.addPostText}>เพิ่มลงในโพสต์ของคุณ</Text>
        <TouchableOpacity onPress={handleImagePick}>
          <Image
            style={styles.icon}
            source={require('../assets/image icon.png')}
          />
        </TouchableOpacity>
      </View>

      {/* แสดงภาพที่เลือก */}
      {selectedImage && (
        <Image
          style={styles.selectedImage}
          source={{ uri: selectedImage }}
        />
      )}
    </View>
  );
};

export default Postscreen;
