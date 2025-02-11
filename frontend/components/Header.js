import React from 'react';
import { View, Image, Text} from 'react-native';
import styles from '../styles/headerStyles';

export default function Header(props){
  return (
    <View style={styles.navbarContainer}>

      <View style={styles.iconContainer}>
        <Image 
          style={styles.iconImage} 
          source={require('./../assets/back.png')} 
        />
      </View>

      <View style={styles.banner}>
        <Text style={styles.text}>{props.title}</Text>      
      </View>

      <View style={styles.iconContainer}>
        <Image
          style={styles.iconImage_logo}
          source={require('./../assets/booboo_logo.png')}
        />
      </View>

      
    </View>
  );
}

