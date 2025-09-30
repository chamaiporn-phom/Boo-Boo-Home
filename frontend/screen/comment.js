import React, { useEffect, useState } from 'react'; 
import { View, Text, Image, TouchableOpacity, TextInput, FlatList, ActivityIndicator } from 'react-native';
import { useRoute } from '@react-navigation/native';
import axios from 'axios';
import styles from '../styles/commentstyles';
import Header from '../components/Header';
import Blogcommu from '../components/BlogCommu';
import CommentCom from '../components/commentcom';
import { ModalNocomment } from '../components/ModalInfo';

const CommentScreen = () => {
  const route = useRoute();
  const { post_id, username } = route.params || {}; 

  const [post, setPost] = useState(null); 
  const [loadingPost, setLoadingPost] = useState(true); 
  const [commentText, setCommentText] = useState('');
  const [comments, setComments] = useState([]);
  const [user, setUser] = useState(null);
  const [modalVisibleSecond, setModalVisibleSecond] = useState(false);

  const fetchPostDetails = async () => {
    if (!post_id) {
      console.error('Error: post_id is undefined, cannot fetch post');
      return;
    }
  
    try {
      console.log('Fetching post details for post_id:', post_id);
      const response = await axios.get(`http://10.0.2.2:3000/api/getPostDetails/${post_id}`);
      
      if (response.status === 200) {
        setPost(response.data);
        setLoadingPost(false); 
      } else {
        console.error('Error: Response status not OK');
      }
    } catch (error) {
      console.error('Error fetching post:', error);
    }
  };

  const handleSendPress = async () => {
    if (!user) {
      setModalVisibleSecond(true);
    }

    if (commentText.trim() === '') {
      return; 
    }
  
    try {
      const newCommentData = {
        username: username,
        content: commentText,
      };
  
      const response = await axios.post(`http://10.0.2.2:3000/api/createComments/${post_id}`, newCommentData);
  
      if (response.status === 200) {
        handleGetAllComments();
        setCommentText('');
      } else {
        console.error('Error: Unable to create comment');
      }
    } catch (error) {
      console.error('Error creating comment:', error);
    }
  };

  const handleGetAllComments = async () => {
    if (!post_id) {
      console.error('Error: post_id is undefined, cannot fetch comments');
      return;
    }
  
    try {
      console.log('Fetching comments for post_id:', post_id);
      const response = await axios.get(`http://10.0.2.2:3000/api/getCommentOfPost/${post_id}`);
      if (response.status === 200) {
        const allComments = response.data.allComments;
        setComments(allComments.map(comment => ({
          username: comment.username_owner,
          profileImage: comment.user_img_owner ? { uri: comment.user_img_owner } : require('../assets/Admin profile.png'),
          postText: comment.content,
          createdAt: comment.created_at
        })));
      } else {
        console.error('Error: Response status not OK');
      }
    } catch (error) {
      console.error('Error fetching comments:', error);
    }
  };

  useEffect(() => {
    if (post_id) {
      fetchPostDetails();
      handleGetAllComments();
    } else {
      console.log('No post_id provided');
    }
  }, [post_id]);

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const response = await axios.get('http://10.0.2.2:3000/api/getCurrentUser');
        setUser(response.data);
      } catch (error) {
        console.error('Error fetching user data:', error);
      }
    };

    fetchUserData();
  }, []);

  return (
    <View style={styles.container}>
      <Header />

      {loadingPost ? (
        <ActivityIndicator size="large" color="#0000ff"/>
      ) : post?.post?.content ? (
        <View style={{ marginTop: 30 }}>
          <Blogcommu
            username={post?.post?.username_owner}
            profileImage={post?.post?.user_img_owner ? { uri: `http://10.0.2.2:3000${post?.post?.user_img_owner}` } : require('../assets/Admin profile.png')}
            postText={post?.post?.content}
            postImage={post?.post?.post_img ? { uri: `http://10.0.2.2:3000${post?.post?.post_img}` } : null}
            comments={post?.post?.comment_count}
            likes={post?.post?.like_count}
          />
        </View>
      ) : (
        <Text style={{ textAlign: 'center', margin: 20 }}>โพสต์ไม่พบ</Text>
      )}

      <FlatList
        data={comments}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => (
          <CommentCom 
            style={{ marginTop: 30 }}
            username={item.username} 
            profileImage={item.profileImage}
            postText={item.postText}
            createdAt={item.createdAt} 
          />
        )}
        keyboardShouldPersistTaps="handled"
        ListHeaderComponent={() => (
          <Text style={styles.textcom}>Comment :</Text>
        )}
        contentContainerStyle={{ paddingBottom: 70 }}
      />

      <View style={styles.commentContainer}>
        <View style={styles.commentHeader}>
          <Image 
            style={styles.profileImage} 
            source={user?.user_img
              ? { uri: user.user_img }
              : require('../assets/Admin profile.png')}
          />
          <TouchableOpacity 
            style={{ flex: 1 }} 
            activeOpacity={1} 
            onPress={() => {
              if (!user) setModalVisibleSecond(true);
            }}
          >
            <TextInput 
              style={styles.textInputWrapper}
              placeholder="พิมพ์คอมเมนต์..."
              placeholderTextColor="#7D7276"
              value={commentText}
              onChangeText={setCommentText}
              editable={!!user}
            />
          </TouchableOpacity>
          <TouchableOpacity 
            onPress={handleSendPress}
            disabled={commentText.trim() === '' || !user} 
          >
            <Image 
              style={styles.sendImage} 
              source={require('../assets/Vector.png')} 
            />
          </TouchableOpacity>
        </View>
      </View>

      <ModalNocomment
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

export default CommentScreen;
