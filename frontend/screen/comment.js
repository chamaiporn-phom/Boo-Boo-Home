import React, { useState } from 'react'; 
import { View, Text, Image, TouchableOpacity, TextInput, FlatList } from 'react-native';
import { useRoute } from '@react-navigation/native';
import styles from '../styles/commentstyles';
import Header from '../components/Header';
import Blogcommu from '../components/BlogCommu';
import CommentCom from '../components/commentcom'; // ใช้ชื่อที่ถูกต้อง

const CommentScreen = () => {
  const route = useRoute();
  const { post } = route.params || {};
  const [commentText, setCommentText] = useState('');
  const [comments, setComments] = useState(post?.comments || []);

  const handleSendPress = () => {
    if (commentText.trim() === '') return;

    const newComment = {
      username: "Admin",
      profileImage: require('../assets/Admin profile.png'),
      postText: commentText,
    };

    setComments([...comments, newComment]);
    setCommentText('');
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <Header />

      {/* โพสต์ต้นฉบับ */}
      {post && (
        <View style={{ marginTop: 20 }}>
          <Blogcommu 
            username={post.username} 
            profileImage={post.profileImage}
            postText={post.postText}
            comments={post.comments}
            likes={post.likes}
          />
        </View>
      )}

      {/* รายการคอมเมนต์ */}
      <FlatList
        data={comments}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => (
          <CommentCom 
            username={item.username} 
            profileImage={item.profileImage}
            postText={item.postText}
          />
        )}
        contentContainerStyle={{ paddingBottom: 70 }}
        keyboardShouldPersistTaps="handled"
        ListHeaderComponent={() => (
          <Text style={styles.textcom}>Comment :</Text>
        )}
      />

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
