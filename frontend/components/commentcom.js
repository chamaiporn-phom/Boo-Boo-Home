import React from 'react';
import { View, Text, Image } from 'react-native';
import styles from '../styles/comment2';

const CommentCom = ({ username, profileImage, postText, createdAt }) => {
  return (
    <View style={styles.blogContainer}>
      <View style={styles.profileContainer}>
        <Image source={profileImage} style={styles.profileImage} />
        {/* แสดงชื่อ • เวลา */}
        <Text style={styles.username}>
          {username} <Text style={styles.dotSeparator}>•</Text> <Text style={styles.timeText}>{createdAt}</Text>
        </Text>
      </View>
      <Text style={styles.postText}>{postText}</Text>
    </View>
  );
};

export default CommentCom;
