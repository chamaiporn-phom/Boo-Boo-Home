import React, {useState} from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import Swiper from 'react-native-swiper';
import { useNavigation } from '@react-navigation/native';
import Svg, { Defs, LinearGradient, Stop, Rect } from 'react-native-svg';
import styles from '../styles/homeStyles';
import Header from '../components/Header';
import Navbar from '../components/Navbar';
import { ModalNoLogin } from '../components/ModalInfo';
import axios from 'axios';
// import { response } from 'express';



const banners = [
  require('../assets/banner.png'),
  require('../assets/banner.png'),
  require('../assets/banner.png'),
];

const buttons = [
  { title: 'จองบริการ', color: '#F875AA', icon: require('../assets/calendar.png'), screen: 'Reservation' },
  { title: 'ชุมชนคนรักสัตว์', color: '#98B9ED', icon: require('../assets/commu.png'), screen: 'Community' },
  { title: 'ติดต่อเรา', color: '#B8DFF8', icon: require('../assets/chat.png'), screen: 'Chat' },
];

const service = [
  { title: 'อาบน้ำ-ตัดขน', icon: require('../assets/service_1.png') },
  { title: 'ฝากเลี้ยง', icon: require('../assets/service_2.png') },
  { title: 'ฝึกสัตว์เลี้ยง', icon: require('../assets/service_3.png') },
  { title: 'PET TAXI', icon: require('../assets/service_4.png') },
];

const image = [
  { title: 'W[R]oof Top', color: '#F875AA', icon: require('../assets/image_1.jpg') },
  { title: ' Dog Swimming', color: '#98B9ED', icon: require('../assets/image_2.jpg') },
  { title: 'Hair Salon', color: '#B8DFF8', icon: require('../assets/image_3.jpg') },
];

const HomeScreen = () => {

  const navigation = useNavigation();
    const [modalVisibleSecond, setModalVisibleSecond] = useState(false);

  const handleButtonPress = (screen) => {
    if(screen === "Reservation"){
      console.log("Pass");
      axios.get('http://10.0.2.2:3000/api/getCurrentUser')
      .then(response => {
        //console.log("User data", response.data);
        navigation.navigate(screen)
      })
      .catch(error => {
        console.error("Error User data", error);
        setModalVisibleSecond(true);
      });



    }
    else{
      navigation.navigate(screen)
    }
  }


  return (
    <View style={styles.container}>
      <Header />
      <Navbar />
      <View style={styles.svgBox}>
        <Svg width="100%" height="100%" viewBox="0 0 100 45">
          <Defs>
            <LinearGradient id="gradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <Stop offset="20%" stopColor="#B8DFF8" />
              <Stop offset="100%" stopColor="#98B9ED" />
            </LinearGradient>
          </Defs>
          <Rect x="0" y="0" width="100%" height="100%" fill="url(#gradient)" />
        </Svg>
      </View>

      <View style={styles.swiperContainer}>
        <Swiper 
          autoplay={true} 
          autoplayTimeout={5} 
          style={styles.swiper}
          dotStyle={styles.dot} 
          activeDotStyle={styles.activeDot}
          showsPagination={true} 
        >
          {banners.map((image, index) => (
            <View key={index} style={styles.slide}>
              <Image source={image} style={styles.image} />
            </View>
          ))}
        </Swiper>
      </View>

      <View style={styles.boxMenu}>
        {buttons.map((btn, index) => (
          <View key={index} style={styles.buttonWrapper}>
            <TouchableOpacity
              style={[styles.reservation, { backgroundColor: btn.color }]}
              //  onPress={() => navigation.navigate(btn.screen)}
              onPress={() => handleButtonPress(btn.screen)}

              
            >
              <Image source={btn.icon} style={styles.buttonIcon} />
            </TouchableOpacity>
            <Text style={styles.Text}>{btn.title}</Text>
          </View>
        ))}
      </View>

      <View style={styles.boxService}>
        <Text style={styles.HeaderServiceText}>บริการสำหรับสัตว์เลี้ยง</Text>
        <View style={styles.dividerService} />
        <View style={styles.Service}>
          {service.map((btn, index) => (
            <View key={index} style={styles.ServiceCircle}>
              <View style={[styles.service]}>
                <Image source={btn.icon} style={styles.buttonIcon} />
              </View>
              <Text style={styles.Text}>{btn.title}</Text>
            </View>
          ))}
        </View>
      </View>

      <View style={styles.boxFacilities}>
        <Text style={styles.HeaderServiceText}>FACILITIES</Text>
        <View style={styles.dividerFac} />
        <View style={styles.Facilities}>
          {image.map((btn, index) => (
            <View key={index} style={styles.FacilitiesImg}>
              <View style={[styles.facilities]}>
                <Image source={btn.icon} style={styles.imageFac} />
              </View>
              <Text style={styles.FacText}>{btn.title}</Text>
            </View>
          ))}
        </View>
      </View>

      <ModalNoLogin
        visible={modalVisibleSecond} 
        onClose={() => setModalVisibleSecond(false)} 
        onConfirm={() => {
          insertReservationInfo();
          setModalVisibleSecond(false);
        }} 
      />
      

    </View>
  );
};

export default HomeScreen;