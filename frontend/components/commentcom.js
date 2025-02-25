import React from 'react';
import { View, Text, Image } from 'react-native';
import styles from '../styles/comment2';

const CommentCom = ({ username, profileImage, postText }) => {
  return (
    <View style={styles.blogContainer}>
      <View style={styles.profileContainer}>
        <Image source={profileImage} style={styles.profileImage} />
        <Text style={styles.username}>{username}</Text>
      </View>
      <Text style={styles.postText}>{postText}</Text>
    </View>
  );
};

export default CommentCom;
