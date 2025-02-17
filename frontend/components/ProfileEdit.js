import React, { useState } from 'react';
import { View, Image, TouchableOpacity, Alert } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import styles from '../styles/EditprofileStyles';

const ProfileeditImage = () => {
    const [profileImage, setProfileImage] = useState(
        'https://img5.pic.in.th/file/secure-sv1/3135715.png' // รูปโปรไฟล์เริ่มต้น
    );

    const pickImage = async () => {
        // ขอ permission ในการเข้าถึงรูปภาพ
        const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
        if (status !== 'granted') {
            Alert.alert("Permission Denied", "You need to grant permission to access the gallery.");
            return;
        }

        let result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.Images,
            allowsEditing: true,
            aspect: [4, 3],
            quality: 1,
        });

        if (!result.canceled) {
            setProfileImage(result.assets[0].uri);
        }
    };

    return (
        <View style={styles.profileImageContainer}>
            {/* รูปโปรไฟล์ */}
            <Image source={{ uri: profileImage }} style={styles.profileImage} />
            
            {/* ปุ่มอัพโหลดรูป */}
            <TouchableOpacity style={styles.editimageIconContainer} onPress={pickImage}>
                <Image source={require('../assets/Editprofileicon.png')} style={styles.editimageIcon} />
            </TouchableOpacity>
        </View>
    );
};

export default ProfileeditImage;
