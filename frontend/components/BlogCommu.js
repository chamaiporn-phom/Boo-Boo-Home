import React, { useState } from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import styles from '../styles/commuStyles';

const Blogcommu = ({ username, profileImage, postText, comments, likes }) => {
  const navigation = useNavigation();
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(likes);

  const handleLikePress = () => {
    setLiked(!liked);
    setLikeCount(liked ? likeCount - 1 : likeCount + 1);
  };

  const handleCommentPress = () => {
    navigation.navigate('Comment', { post: { username, profileImage, postText, comments, likes } });
  };

  return (
    <View style={styles.blogContainer}>
      <View style={styles.backgroundBox} />
      <View style={styles.profileContainer}>
        <Image source={profileImage} style={styles.profileImage} />
        <Text style={styles.username}>{username}</Text>
      </View>
      <Text style={styles.postText}>{postText}</Text>
      <View style={styles.reactionContainer}>
        {/* ปุ่มไลก์ */}
        <TouchableOpacity style={styles.reactionButton} onPress={handleLikePress}>
          <Image source={liked ? require('../assets/heart_red.png') : require('../assets/heart.png')} style={styles.reactionIcon} />
          <Text style={styles.reactionText}>({likeCount})</Text>
        </TouchableOpacity>
        
        {/* ปุ่มคอมเมนต์ */}
        <TouchableOpacity style={styles.reactionButton} onPress={handleCommentPress}>
          <Image source={require('../assets/comment.png')} style={styles.reactionIcon} />
          <Text style={styles.reactionText}>({comments})</Text>
        </TouchableOpacity>

        
      </View>
    </View>
  );
};

export default Blogcommu;
