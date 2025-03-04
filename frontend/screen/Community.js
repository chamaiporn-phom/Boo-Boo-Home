import React from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native'; // ใช้ useRoute เพื่อรับข้อมูลจาก Postscreen
import styles from '../styles/commuStyles';
import Header from '../components/Header';
import Blogcommu from '../components/BlogCommu';
import Navbar from '../components/Navbar';

const CommunityScreen = () => {
  // ข้อมูลของโพสต์
  const navigation = useNavigation();
  const route = useRoute(); // ใช้เพื่อดึงข้อมูลจาก Postscreen

  const { postData } = route.params || {}; // รับข้อมูลโพสต์จาก navigation

  return (
    <View style={styles.container}>
      <Header title={"ชุมชนคนรักสัตว์"} />

      {/* ช่องป้อนข้อความ */}
      <TouchableOpacity
        style={styles.postInputContainer}
        onPress={() => navigation.navigate('Post')} // นำทางไปยังหน้า Post
      >
        <Image source={require('../assets/Admin profile.png')} style={styles.profileImage} />
        <View style={styles.textInputWrapper}>
          <Text style={styles.placeholderText}>แบ่งปันเรื่องราวของสัตว์เลี้ยงคุณได้ที่นี่..</Text>
        </View>
      </TouchableOpacity>

      {/* บล็อกโพสต์ */}
      {postData && (
        <Blogcommu
          username={postData.username}
          profileImage={require('../assets/Admin profile.png')}
          postText={postData.postText}
          comments={postData.comments}
          likes={postData.likes}
        />
      )}

      <Navbar navigation={navigation} />
    </View>
  );
};

export default CommunityScreen;
