import React, { useState } from 'react';
import { View, Text, Image, TouchableOpacity, TextInput } from 'react-native';
import styles from '../styles/profileStyles';

import { useNavigation } from '@react-navigation/native';

const ComProfile = ({ username, gender, phone, isEditing, setIsEditing }) => {
    const [editUsername, setEditUsername] = useState(username);
    const [editGender, setEditGender] = useState(gender);
    const [editPhone, setEditPhone] = useState(phone);

    const navigation = useNavigation();

    return (
        <View style={{ alignItems: 'center' }}>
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

                <View style={styles.profileImageContainer}>
                    <Image 
                        source={{ uri: 'https://img5.pic.in.th/file/secure-sv1/3135715.png' }}  
                        style={styles.profileImage} 
                    />
                </View>

                {isEditing ? (
                    <>
                        <View style={styles.inputContainer}>
                            <Text style={styles.label}>ชื่อ :</Text>
                            <TextInput 
                                style={styles.input} 
                                value={editUsername} 
                                onChangeText={setEditUsername} 
                            />
                        </View>

                        <View style={styles.inputContainer}>
                            <Text style={styles.label}>เพศ :</Text>
                            <TextInput 
                                style={styles.input} 
                                value={editGender} 
                                onChangeText={setEditGender} 
                            />
                        </View>

                        <View style={styles.inputContainer}>
                            <Text style={styles.label}>เบอร์โทรศัพท์ :</Text>
                            <TextInput 
                                style={styles.input} 
                                value={editPhone} 
                                onChangeText={setEditPhone} 
                                keyboardType="phone-pad" 
                            />
                        </View>
                    </>
                ) : (
                    <>
                        <Text style={styles.text}>ชื่อผู้ใช้ : {editUsername}</Text>
                        <Text style={styles.text}>เพศ : {editGender}</Text>
                        <Text style={styles.text}>เบอร์โทรศัพท์ : {editPhone}</Text>
                    </>
                )}
            </View>

            <View style={styles.buttonContainer}>
                {isEditing ? (
                    <>
                        <TouchableOpacity style={[styles.button, styles.primaryButton]} onPress={() => setIsEditing(false)}>
                            <Text style={styles.primaryButtonText}>บันทึก</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={[styles.button, styles.secondaryButton]} onPress={() => setIsEditing(false)}>
                            <Text style={styles.secondaryButtonText}>ยกเลิก</Text>
                        </TouchableOpacity>
                    </>
                ) : (
                    <>
                        <TouchableOpacity style={[styles.button, styles.primaryButton]}>
                            <Text style={styles.primaryButtonText}>ประวัติการจอง</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={[styles.button, styles.secondaryButton]}>
                            <Text style={styles.secondaryButtonText}>LOG OUT</Text>
                        </TouchableOpacity>
                    </>
                )}
            </View>
        </View>
    );
};

export default ComProfile;
