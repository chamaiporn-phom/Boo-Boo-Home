import React, { useState } from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import styles from '../styles/commuStyles';

const Blogcommu = ({ username, profileImage, postText, comments, likes }) => {
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(likes);

  const handleLikePress = () => {
    setLiked(!liked);
    setLikeCount(liked ? likeCount - 1 : likeCount + 1);
  };

  return (
    <View style={styles.blogContainer}>
      {/* Background Box */}
      <View style={styles.backgroundBox} />
      
      {/* User Profile */}
      <View style={styles.profileContainer}>
        <Image source={profileImage} style={styles.profileImage} />
        <Text style={styles.username}>{username}</Text>
      </View>
      
      {/* Post Content */}
      <Text style={styles.postText}>{postText}</Text>
      
      {/* Reactions */}
      <View style={styles.reactionContainer}>
        {/* Comment Button */}
        <TouchableOpacity style={styles.reactionButton}>
          <Image source={require('../assets/comment.png')} style={styles.reactionIcon} />
          <Text style={styles.reactionText}>({comments})</Text>
        </TouchableOpacity>

        {/* Like Button */}
        <TouchableOpacity style={styles.reactionButton} onPress={handleLikePress}>
          <Image 
            source={liked ? require('../assets/heart_red.png') : require('../assets/heart.png')} 
            style={styles.reactionIcon} 
          />
          <Text style={styles.reactionText}>({likeCount})</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default Blogcommu;
