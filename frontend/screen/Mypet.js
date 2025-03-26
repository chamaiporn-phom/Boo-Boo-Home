import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet, Image, TouchableOpacity, RefreshControl } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import Header from '../components/Header';
import AddPetButton from '../components/AddPetButton';
import Icon from 'react-native-vector-icons/FontAwesome';
import Navbar from '../components/Navbar';

const Mypet = () => {
  const navigation = useNavigation();
  const [pets, setPets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    fetchPets();

    // รีเฟรชหน้าเมื่อกลับมาที่หน้า Mypet
    const unsubscribe = navigation.addListener('focus', () => {
      fetchPets(); // เมื่อหน้า Mypet โฟกัส จะทำการดึงข้อมูลสัตว์เลี้ยงใหม่
    });

    return unsubscribe; // ลบการฟังเมื่อออกจากหน้า
  }, [navigation]);

  const fetchPets = async () => {
    setLoading(true);
    try {
      const response = await fetch('http://10.0.2.2:3000/api/getPetOfUser');
      const data = await response.json();
      setPets(data.petProfiles); // ตั้งค่า pets ใหม่
      setLoading(false);
    } catch (error) {

      setLoading(false);
    }
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    await fetchPets();
    setRefreshing(false);
  };

  const renderPet = ({ item }) => (
    <View style={styles.petCard}>
      <View style={styles.petInfo}>
        <Image 
          source={item.pet_img ? { uri: item.pet_img } : require('../assets/default_pet.jpg')} 
          style={styles.petImage} 
        />
        <View style={styles.petDetails}>
          <Text style={styles.petName}>{item.name}</Text>
          <Text>Sex: {item.sex}</Text>
          <Text>Age: {item.age}</Text>
          <Text>Weight: {item.weight} kg</Text>
          <Text>Size: {item.size}</Text>
        </View>
      </View>
      <TouchableOpacity 
        style={styles.editIcon}
        onPress={() => navigation.navigate('EditPet', { pet_id: item.pet_id })}
      >
        <Icon name="edit" size={20} color="#000" />
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <Header style={styles.Header1} />
      
      {loading ? (
        <Text>Loading...</Text>
      ) : (
        <FlatList
          data={pets}
          renderItem={renderPet}
          keyExtractor={(item) => item.pet_id.toString()}
          contentContainerStyle={styles.flatListContent}
          refreshControl={
            <RefreshControl 
              refreshing={refreshing} 
              onRefresh={handleRefresh} 
            />
          }
        />
      )}
      <View style={styles.addPetButtonContainer}>
        <AddPetButton onPress={() => navigation.navigate('Addpet')} width="90%" />
      </View>
      <Navbar />
    </View>
  );
};

const styles = StyleSheet.create({
  Header1:{
    zIndex:2,
  },
  container: {
    backgroundColor: '#f5f5f5',
    flex: 1,
    justifyContent: 'flex-start',
  },
  petCard: {
    backgroundColor: '#fff',
    padding: 15,
    marginVertical: 10,
    marginHorizontal: 15,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
    position: 'relative',
    zIndex:1,
  },
  flatListContent: {
    paddingTop: 150,
    paddingBottom: 20,
  },
  addPetButtonContainer: {
    marginBottom: 100,
    alignItems: 'center',
  },
  petInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  petImage: {
    width: 100,
    height: 100,
    borderRadius: 10,
    marginRight: 10,
  },
  petDetails: {
    flex: 1,
  },
  petName: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  editIcon: {
    position: 'absolute',
    top: 10,
    right: 10,
    padding: 5,
  },
});

export default Mypet;