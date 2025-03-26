import React, { useEffect, useState } from 'react';
import { View, Text, Image, TouchableOpacity, FlatList, ActivityIndicator } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import axios from 'axios';
import styles from '../styles/commuStyles';
import Header from '../components/Header';
import Blogcommu from '../components/BlogCommu';
import Navbar from '../components/Navbar';
import { Alert } from 'react-native';

const CommunityScreen = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const [getallposts, setGetAllPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);

  const handleGetAllPosts = async () => {
    try {
      const response = await axios.get('http://10.0.2.2:3000/api/getAllPosts');
      setGetAllPosts(response.data.posts);
      setLoading(false);
    } catch (error) {
      console.error(' Error fetching all posts:', error);
      setLoading(false);
    }
  };

  useEffect(() => {
    handleGetAllPosts();
  }, []);

  const handleCommentClick = (post_id, username) => {
    console.log('Navigating to CommentScreen with:', { post_id, username });
    navigation.navigate('Comment', { post_id, username });
  };

  const renderItem = ({ item }) => {
    return (
      <Blogcommu
        post_id={item.post_id}
        username={item.username_owner}
        profileImage={item.user_img_owner ? { uri: item.user_img_owner } : require('../assets/Admin profile.png')}
        postText={item.content}
        postImage={item.post_img ? { uri: item.post_img } : null}
        comments={item.comment_count}
        likes={item.like_count}
        statusLike={item.status_like}
        onCommentClick={() => {
          console.log('Clicked post id:', item.post_id);
          handleCommentClick(item.post_id, item.username_owner);
        }}
      />
    );
  };

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const response = await axios.get('http://10.0.2.2:3000/api/getCurrentUser');
        setUser(response.data);
      } catch (error) {
        console.error('Error fetching user data:', error);
        console.log(error.response ? error.response.data : 'No response data');
      }
    };

    fetchUserData();
  }, []);

  return (
    <View style={styles.container}>
      <Header title={"ชุมชนคนรักสัตว์"} />

      <TouchableOpacity
        style={[styles.postInputContainer, { zIndex: 1 }]}
        onPress={() => {
          if (!user) {
            Alert.alert("กรุณาเข้าสู่ระบบ", "กรุณา Login ก่อนที่จะโพสต์");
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

      {loading ? (
        <ActivityIndicator size="large" color="#0000ff" />
      ) : (
        <FlatList
          data={getallposts}
          keyExtractor={(item) => item.post_id?.toString() || Math.random().toString()}
          renderItem={renderItem} 
        />
      )}

      <Navbar navigation={navigation} />
    </View>
  );
};

export default CommunityScreen;
