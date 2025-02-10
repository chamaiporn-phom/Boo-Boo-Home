import React from 'react';
import { View, Image, TouchableOpacity } from 'react-native';
import { useNavigation, getFocusedRouteNameFromRoute } from '@react-navigation/native';
import styles from '../styles/headerStyles';

const Header = ({ state }) => {
  const navigation = useNavigation();
  
  const currentRoute = state.routes[state.index].name;

  return (
    <View style={styles.navbarContainer}>

      <View style={styles.iconContainer}>
        <Image 
          style={styles.iconImage} 
          source={require('./../assets/back.png')} 
          onTouchEnd={() => navigation.navigate('Home')}
        />
      </View>

      <View style={styles.banner}></View>

      <View style={styles.iconContainer}>
        <Image
          style={styles.iconImage_logo}
          source={require('./../assets/booboo_logo.png')}
        />
      </View>

      
    </View>
  );
};

export default Header;