import React from 'react'; 
import { View, Image } from 'react-native';
import styles from '../styles/EditprofileStyles';

const ProfileImage = () => {
    return (
        <View style={styles.profileImageContainer}>
            {/* รูปโปรไฟล์ */}
            <Image 
                source={{ uri: 'https://img5.pic.in.th/file/secure-sv1/3135715.png' }}  
                style={styles.profileImage} 
            />
        </View>
    );
};

export default ProfileImage;





