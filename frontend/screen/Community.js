import React from 'react';
import { View, Text, Image, TextInput, TouchableOpacity } from 'react-native';
import styles from '../styles/commuStyles';
import Header from '../components/Header';
import Blogcommu from '../components/BlogCommu';

const CommunityScreen = () => {
  // ข้อมูลของโพสต์
  const postData = {
    username: "DEKMAI_D",
    postText: "น้องๆไม่ยอมกินข้าวเลย เราควรทำยังไงดี",
    comments: 22,
    likes: 16,
  };

  return (
    <View style={styles.container}>
      <Header title={"ชุมชนคนรักสัตว์"} />

      {/* ช่องป้อนข้อความ */}
      <View style={styles.postInputContainer}>
        <Image source={require('../assets/Admin profile.png')} style={styles.profileImage} />
        <TouchableOpacity style={styles.textInputWrapper}>
          <Text style={styles.placeholderText}>แบ่งปันเรื่องราวของสัตว์เลี้ยงคุณได้ที่นี่..</Text>
        </TouchableOpacity>
      </View>

      {/* บล็อกโพสต์ */}
      <Blogcommu 
        username={postData.username}
        profileImage={require('../assets/Admin profile.png')}
        postText={postData.postText}
        comments={postData.comments}
        likes={postData.likes}
      />
    </View>
  );
};

export default CommunityScreen;
