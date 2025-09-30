import React, { useState, useEffect } from 'react';
import { View, Text, Image, TouchableOpacity, TextInput } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import axios from 'axios';
import styles from '../styles/poststyles';
import { launchImageLibrary } from 'react-native-image-picker';
import Header from '../components/Header';

const Postscreen = () => {
  const [status, setStatus] = useState('');
  const [selectedImage, setSelectedImage] = useState(null);
  const [user, setUser] = useState(null);
  const navigation = useNavigation();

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

  const handleImagePick = () => {
    launchImageLibrary(
      {
        mediaType: 'photo',
        quality: 1,
      },
      (response) => {
        console.log(response);
        if (response.assets && response.assets.length > 0) {
          setSelectedImage(response.assets[0].uri);
        } else {
          console.log('Image selection cancelled or failed');
        }
      }
    );
  };

  const postData = {
    username: user ? user.username : '๊Username',
    content: status,
    comments: 0,
    likes: 0,
    image: selectedImage,
  };

  const handlePostSubmit = async () => {
    try {
      const response = await axios.post('http://10.0.2.2:3000/api/createPosts', postData);
      console.log('Post created successfully:', response.data);
      navigation.navigate('Community', { postData: postData });
    } catch (error) {
      console.error('Error creating post:', error);
      console.log(error.response ? error.response.data : 'No response data');
    }
  };

  return (
    <View style={styles.container}>
      <Header />
      <View style={styles.header}>
        <Image
          style={styles.avatar}
          source={user?.user_img ? { uri: user.user_img } : require('../assets/Admin profile.png')}
        />
        <View style={styles.headerText}>
          <Text style={styles.username}>{user?.username || 'JOPINWZA007'}</Text>
        </View>
        <TouchableOpacity style={styles.button} onPress={handlePostSubmit}>
          <Text style={styles.buttonText}>โพสต์</Text>
        </TouchableOpacity>
      </View>

      <TextInput
        style={styles.status}
        value={status}
        onChangeText={setStatus}
        multiline={true}
        placeholder="คุณกำลังคิดอะไรอยู่......"
        secureTextEntry
      />

      <View style={styles.addPostContainer}>
        <Text style={styles.addPostText}>เพิ่มลงในโพสต์ของคุณ</Text>
        <TouchableOpacity onPress={handleImagePick}>
          <Image
            style={styles.icon}
            source={require('../assets/image icon.png')}
          />
        </TouchableOpacity>
      </View>

      {selectedImage && (
        <Image
          style={styles.selectedImage}
          source={{ uri: selectedImage }}
        />
      )}
    </View>
  );
};

export default Postscreen;
