// ProfileScreen.js
import React, { useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { View, TouchableOpacity, Image } from 'react-native';
import styles from './styles/EditStyles';
import ProfileButton from './components/ProfileButton';
import ProfileImage from './components/ProfileImage';
import ProfileInput from './components/ProfileInput';
import ProfileText from './components/ProfileText';

const ProfileScreen = ({ username, gender, phone, isEditing, setIsEditing }) => {
  const [editUsername, setEditUsername] = useState(username);
  const [editGender, setEditGender] = useState(gender);
  const [editPhone, setEditPhone] = useState(phone);

  const navigation = useNavigation();

  return (
    <View style={styles.container}>
        <View style={styles.box}>
            {!isEditing && (
                <TouchableOpacity 
                    style={styles.editIconContainer} 
                    onPress={() => navigation.navigate('EditProfile')}
                >
                    <Image 
                        source={{ uri: 'https://img5.pic.in.th/file/secure-sv1/flowbite_edit-solid.png' }} 
                        style={styles.editIcon} 
                    />
                </TouchableOpacity>
            )}

            <ProfileImage />

            {isEditing ? (
                <>
                    <ProfileInput label="ชื่อ" value={editUsername} onChangeText={setEditUsername} />
                    <ProfileInput label="เพศ" value={editGender} onChangeText={setEditGender} />
                    <ProfileInput label="เบอร์โทรศัพท์" value={editPhone} onChangeText={setEditPhone} keyboardType="phone-pad" />
                </>
            ) : (
                <>
                    <ProfileText label="ชื่อผู้ใช้" value={editUsername} />
                    <ProfileText label="เพศ" value={editGender} />
                    <ProfileText label="เบอร์โทรศัพท์" value={editPhone} />
                </>
            )}
        </View>

        <View style={styles.buttonContainer}>
            {isEditing ? (
                <>
                    <ProfileButton 
                        title="บันทึก" 
                        onPress={() => setIsEditing(false)} 
                        style={styles.primaryButton} 
                        textStyle={styles.primaryButtonText} 
                    />
                    <ProfileButton 
                        title="ยกเลิก" 
                        onPress={() => setIsEditing(false)} 
                        style={styles.secondaryButton} 
                        textStyle={styles.secondaryButtonText} 
                    />
                </>
            ) : (
                <>
                    <ProfileButton 
                        title="ประวัติการจอง" 
                        onPress={() => navigation.navigate('History')} 
                        style={styles.primaryButton} 
                        textStyle={styles.primaryButtonText} 
                    />
                    <ProfileButton 
                        title="LOG OUT" 
                        onPress={() => navigation.navigate('Register')} 
                        style={styles.secondaryButton} 
                        textStyle={styles.secondaryButtonText} 
                    />
                </>
            )}
        </View>
    </View>
  );
};

export default ProfileScreen;
