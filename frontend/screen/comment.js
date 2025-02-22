import React, { useState } from 'react';
import { View, Text, Image, TouchableOpacity, TextInput } from 'react-native';
import { useRoute } from '@react-navigation/native';
import styles from '../styles/commentstyles';
import Header from '../components/Header';
import Blogcommu from '../components/BlogCommu';

const CommentScreen = () => {
  const route = useRoute();
  const { post } = route.params || {};
  const [commentText, setCommentText] = useState(''); // ใช้เก็บข้อความคอมเมนต์

  const handleSendPress = () => {
    console.log("ส่งคอมเมนต์:", commentText);
    setCommentText(''); // ล้างช่องพิมพ์หลังจากกดส่ง
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <Header />

      {/* โพสต์ที่ถูกส่งมา */}
      {post && (
        <View style={{ top : 30 }}>
          <Blogcommu 
            username={post.username} 
            profileImage={post.profileImage}
            postText={post.postText}
            comments={post.comments}
            likes={post.likes}
          />
          <Text style={styles.textcom}>
            comment :
          </Text>
        </View>
      )}

      {/* ช่องป้อนคอมเมนต์ */}
      <View style={styles.commentContainer}>
        <View style={styles.commentHeader}>
          <Image style={styles.profileImage} source={require('../assets/Admin profile.png')} />
          <TextInput 
            style={styles.textInputWrapper}
            placeholder="พิมพ์คอมเมนต์..."
            placeholderTextColor="#7D7276"
            value={commentText}
            onChangeText={setCommentText}
          />
          <TouchableOpacity onPress={handleSendPress}>
            <Image style={styles.sendImage} source={require('../assets/Vector.png')} />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default CommentScreen;
