import React, { useEffect } from 'react';
import { View, Image } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import GradientBackground from '../components/Gradient';  
import styles from '../styles/loadStyles';

const LoadScreen = () => {
  const navigation = useNavigation();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.replace('Main');
    }, 3000);

    return () => clearTimeout(timer);
  }, [navigation]);

  return (
    <View style={styles.container}>
      <GradientBackground />
      <Image 
        style={styles.iconImage} 
        source={require('../assets/logo_loadScreen.png')} 
      />
    </View>
  );
};

export default LoadScreen;
