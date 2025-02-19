import React, { useState } from 'react';
import { View, Text, Image, TextInput, TouchableOpacity } from 'react-native';
import styles from '../styles/chatStyles';
import Header from '../components/Header';

const ChatScreen = () => {
  const [message, setMessage] = useState(""); // สำหรับข้อความที่พิมพ์
  const [messages, setMessages] = useState([]); // เก็บข้อความทั้งหมดที่ส่ง

  const handleSend = () => {
    if (message.trim()) {
      // ส่งข้อความ
      setMessages([...messages, { text: message, isUser: true }]); // เพิ่มข้อความของผู้ใช้ในข้อความ
      setMessage(""); // ล้างข้อความหลังจากส่ง
    }
  };

  return (
    <View style={styles.container}>
      <Header title={"ติดต่อเรา"} />
      
      {/* ข้อความจากซ้าย (จาก Admin) */}
      <View style={styles.messageContainer}>
        <Image 
          style={styles.profileImage} 
          source={require('../assets/Admin profile.png')} 
        />
        <View style={styles.messageBox}>
          <Text style={styles.messageText}>คุณมีอะไรให้พวกเราช่วยไหม</Text>
        </View>
        <Text style={styles.timestamp}>0:20</Text>
      </View>

      {/* แสดงข้อความจากขวา (ข้อความที่ส่งจากผู้ใช้) */}
      {messages.map((msg, index) => (
        <View key={index} style={styles.messageContainerRight}>
          <Text style={styles.readText}>READ</Text>
          <View style={styles.messageBox}>
            <Text style={styles.messageText}>{msg.text}</Text>
          </View>
          <Image 
            style={styles.profileImage} 
            source={require('../assets/image 13.png')} 
          />
        </View>
      ))}

      {/* ช่องสำหรับพิมพ์ข้อความ */}
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.inputBox}
          placeholder="พิมพ์ข้อความ..."
          value={message}
          onChangeText={setMessage}
        />
        <TouchableOpacity onPress={handleSend}>
        <Image
          source={require('../assets/send message.png')}
        />
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default ChatScreen;
