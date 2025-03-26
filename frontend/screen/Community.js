import React, { useEffect, useState } from 'react';
import { View, Text, Image, TouchableOpacity, ActivityIndicator, Alert, ScrollView, Platform } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import axios from 'axios';
import styles from '../styles/commuStyles';
import Header from '../components/Header';
import Blogcommu from '../components/BlogCommu';
import Navbar from '../components/Navbar';
import { ModalNopost } from '../components/ModalInfo';

const CommunityScreen = () => {
  const navigation = useNavigation();
  const [getallposts, setGetAllPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);
  const [modalVisibleSecond, setModalVisibleSecond] = useState(false);

  useEffect(() => {
    handleGetAllPosts();
    fetchUserData();
  }, []);

  const handleGetAllPosts = async () => {
    try {
      const response = await axios.get('http://10.0.2.2:3000/api/getAllPosts');
      setGetAllPosts(response.data.posts);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching all posts:', error);
      setLoading(false);
    }
  };

  const fetchUserData = async () => {
    try {
      const response = await axios.get('http://10.0.2.2:3000/api/getCurrentUser');
      setUser(response.data);
    } catch (error) {
      console.error('Error fetching user data:', error);
    }
  };

  return (
    <View style={{ flex: 1 }}>
      {/* Fixed Section: Header and TextInputWrapper */}
      <View style={[styles.container, { height: 200, position: 'absolute', top: 0, left: 0, right: 0, zIndex: 1 }]}>
        <Header title={"ชุมชนคนรักสัตว์"} />
        <View style={[styles.postInputContainer, { marginBottom: 10 }]}>
          <TouchableOpacity
            style={{ flexDirection: 'row', alignItems: 'center' }}
            onPress={() => {
              if (!user) {
                // Alert.alert("กรุณาเข้าสู่ระบบ", "กรุณา Login ก่อนที่จะโพสต์");
                setModalVisibleSecond(true);
              } else {
                navigation.navigate('Post');
              }
            }}
          >
            <Image 
              style={styles.profileImage} 
              source={user?.user_img
                ? { uri: user.user_img }
                : require('../assets/Admin profile.png')}
            />
            <View style={styles.textInputWrapper}>
              <Text style={styles.placeholderText}>แบ่งปันเรื่องราวของสัตว์เลี้ยงคุณได้ที่นี่..</Text>
            </View>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView 
        style={{ marginTop: 90 , marginBottom: 70}}
        keyboardShouldPersistTaps="handled"
      >
        {loading ? (
          <ActivityIndicator size="large" color="#0000ff" />
        ) : (
          getallposts.map((item) => (
            <Blogcommu
              key={item.post_id}
              post_id={item.post_id}
              username={item.username_owner}
              profileImage={item.user_img_owner ? { uri: item.user_img_owner } : require('../assets/Admin profile.png')}
              postText={item.content}
              postImage={item.post_img ? { uri: item.post_img } : null}
              comments={item.comment_count}
              likes={item.like_count}
              statusLike={item.status_like}
              onCommentClick={() => navigation.navigate('Comment', { post_id: item.post_id, username: item.username_owner })}
            />
          ))
        )}
      </ScrollView>

      {/* Fixed Navbar at the bottom */}
      <View style={{ position: 'absolute', bottom: 0, left: 0, right: 0 }}>
        <Navbar navigation={navigation} />
      </View>
      <ModalNopost
              visible={modalVisibleSecond} 
              onClose={() => setModalVisibleSecond(false)} 
              onConfirm={() => {
                insertReservationInfo();
                setModalVisibleSecond(false);
              }} 
            />
    </View>
  );
};

export default CommunityScreen;