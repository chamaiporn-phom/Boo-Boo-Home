import React from 'react'; 
import { View, Image } from 'react-native';
import styles from '../styles/EditprofileStyles';

const ProfileImage = ({ imageUri }) => {
    return (
        <View style={styles.profileImageContainer}>
            {/* รูปโปรไฟล์ */}
            <Image 
                source={{ uri: imageUri }}  
                style={styles.profileImage} 
            />
        </View>
    );
};

export default ProfileImage;
