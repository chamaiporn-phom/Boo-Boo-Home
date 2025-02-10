import React from 'react';
import { View, Image, TouchableOpacity } from 'react-native';
import { useNavigation, getFocusedRouteNameFromRoute } from '@react-navigation/native';
import styles from '../styles/headerStyles';

const Header = ({ state }) => {
  const navigation = useNavigation();
  
  const currentRoute = state.routes[state.index].name;

  return (
    <View style={styles.navbarContainer}>
      <TouchableOpacity 
        style={styles.iconContainer} 
        onPress={() => navigation.navigate('Home')}
      >
        <Image 
          style={styles.iconImage} 
          source={currentRoute === 'Home' 
            ? require('./../assets/home_active.png') 
            : require('./../assets/back.png')}
        />
      </TouchableOpacity>

      <TouchableOpacity 
        style={styles.iconContainer} 
        onPress={() => navigation.navigate('MyPet')}
      >
        <Image 
          style={styles.iconImage_logo} 
          source={currentRoute === 'MyPet' 
            ? require('./../assets/mypet_active.png') 
            : require('./../assets/booboo_logo.png')}
        />
      </TouchableOpacity>
    </View>
  );
};

export default Header;