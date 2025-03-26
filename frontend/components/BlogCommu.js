import React, { useState, useEffect } from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import axios from 'axios';
import styles from '../styles/commuStyles';

const Blogcommu = ({ post_id, username, profileImage, postText, postImage, comments, likes }) => {
  const navigation = useNavigation();
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(likes);
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCurrentUser = async () => {
      try {
        const response = await axios.get('http://10.0.2.2:3000/api/getCurrentUser');
        if (response.status === 200) {
          setCurrentUser(response.data);
        }
      } catch (error) {
        console.error('Error fetching current user:', error);
      }
    };

    fetchCurrentUser();
  }, []);

  useEffect(() => {
    if (!currentUser) return;

    const checkUserLike = async () => {
      try {
        const response = await axios.get(`http://10.0.2.2:3000/api/likes/${post_id}`);
        if (response) {
          setLiked(true);
        } else {
          setLiked(false);
        }
      } catch (error) {
        console.error('Error Liked checking like status:', error);
      } finally {
        setLoading(false);
      }
    };

    checkUserLike();
  }, [currentUser, post_id]);

  const handleLikePress = async () => {
    if (!currentUser) {
      console.error('User not logged in!');
      return;
    }

    try {
      const response = await axios.post(`http://10.0.2.2:3000/api/createLikes/${post_id}`, {
        user_id: currentUser.id,
      });

      if (response.status === 200) {
        setLiked((prevLiked) => !prevLiked);
        setLikeCount((prevCount) => (liked ? prevCount - 1 : prevCount + 1));
      } else {
        console.error('Error liking post:', response.data);
      }
    } catch (error) {
      console.error('Error liking post:', error);
    }
  };

  const handleCommentPress = () => {
    navigation.navigate('Comment', { post_id, username });
  };

  return (
    <View style={styles.blogContainer}>
      <View style={styles.backgroundBox} />
      <View style={styles.profileContainer}>
        <Image source={profileImage} style={styles.profileImage} />
        <Text style={styles.username}>{username}</Text>
      </View>
      
      <Text style={styles.postText}>{postText}</Text>

      {postImage && <Image source={postImage} style={styles.postImage} />}

      <View style={styles.reactionContainer}>
        <TouchableOpacity style={styles.reactionButton} onPress={handleLikePress} disabled={loading}>
          <Image 
            source={liked ? require('../assets/heart_red.png') : require('../assets/heart.png')} 
            style={styles.reactionIcon} 
          />
          <Text style={styles.reactionText}>({likeCount})</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.reactionButton} onPress={handleCommentPress}>
          <Image source={require('../assets/comment.png')} style={styles.reactionIcon} />
          <Text style={styles.reactionText}>({comments})</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default Blogcommu;
