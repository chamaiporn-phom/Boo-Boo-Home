import React, { useState, useCallback } from 'react';
import { View, FlatList, StyleSheet, Modal, Text, TouchableOpacity } from 'react-native';
import { useNavigation, useFocusEffect } from '@react-navigation/native'; // 👈 เพิ่ม useFocusEffect
import Header from './components/Header';
import PetCard from './components/PetCard';
import AddPetButton from './components/AddPetButton';

const Mypet = () => {
  const navigation = useNavigation();
  
  const [pets, setPets] = useState([]);
  const [selectedPet, setSelectedPet] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [buttonWidth, setButtonWidth] = useState('90%');

  // รีโหลดข้อมูลเมื่อกลับมาหน้า Mypet.js
  useFocusEffect(
    useCallback(() => {
      // 📌 ถ้ามีระบบดึงข้อมูลสัตว์เลี้ยงจากฐานข้อมูล ให้ดึงข้อมูลใหม่ตรงนี้
      console.log("🔄 กลับมาหน้า Mypet.js, รีโหลดข้อมูลสัตว์เลี้ยง");
    }, [])
  );

  const addPet = () => {
    const newPet = {
      id: Date.now(), // ใช้ค่า timestamp เพื่อให้ id ไม่ซ้ำ
      name: `ชื่อสัตว์เลี้ยง`,
      gender: 'ไม่ระบุ',
      age: 'ไม่ระบุ',
      weight: 'ไม่ระบุ',
      image: 'https://placehold.co/99x99'
    };
    setPets([...pets, newPet]);
    setButtonWidth('100%');
  };

  const removePet = (id) => {
    setPets(pets.filter((pet) => pet.id !== id));
    setModalVisible(false);
    if (pets.length === 1) {
      setButtonWidth('90%');
    }
  };

  return (
    <View style={styles.container}>
      <Header />

      {pets.length === 0 ? (
        <View style={styles.centerButton}>
          <AddPetButton onPress={addPet} width={buttonWidth} />
        </View>
      ) : (
        <FlatList
          data={pets}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item, index }) => (
            <PetCard 
              pet={item} 
              onEdit={() => { setSelectedPet(item); setModalVisible(true); }} 
              style={index === 0 ? { marginTop: 150 } : {}}
            />
          )}
          contentContainerStyle={styles.petList}
          ListFooterComponent={<AddPetButton onPress={addPet} width={buttonWidth} />}
        />
      )}

      <Modal visible={modalVisible} transparent animationType="slide">
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>จัดการสัตว์เลี้ยง</Text>
            <Text>{selectedPet?.name}</Text>

            <View style={styles.buttonRow}>
              <TouchableOpacity 
                style={styles.editButton} 
                onPress={() => {
                  setModalVisible(false);
                  navigation.navigate("Addpet", { pet: selectedPet }); // 👈 กลับไปหน้าแก้ไข
                }}
              >
                <Text style={styles.editText}>✏️ แก้ไขสัตว์เลี้ยง</Text>
              </TouchableOpacity>

              <TouchableOpacity 
                style={styles.deleteButton} 
                onPress={() => removePet(selectedPet?.id)}
              >
                <Text style={styles.deleteText}>🗑️ ลบสัตว์เลี้ยง</Text>
              </TouchableOpacity>
            </View>

            <TouchableOpacity 
              style={styles.closeButton} 
              onPress={() => setModalVisible(false)}
            >
              <Text style={styles.closeText}>ปิด</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9F9F9',
  },
  petList: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  centerButton: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContent: {
    width: 320,
    padding: 20,
    backgroundColor: 'white',
    borderRadius: 10,
    alignItems: 'center',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginTop: 10,
  },
  editButton: {
    backgroundColor: '#005792',
    padding: 10,
    borderRadius: 5,
    flex: 1,
    marginRight: 5,
    alignItems: 'center',
  },
  deleteButton: {
    backgroundColor: '#FF3B30',
    padding: 10,
    borderRadius: 5,
    flex: 1,
    marginLeft: 5,
    alignItems: 'center',
  },
  deleteText: {
    color: 'white',
    fontWeight: 'bold',
  },
  editText: {
    color: 'white',
    fontWeight: 'bold',
  },
  closeButton: {
    backgroundColor: '#007AFF',
    padding: 10,
    borderRadius: 5,
    marginTop: 10,
    alignItems: 'center',
    width: '100%',
  },
  closeText: {
    color: 'white',
    fontWeight: 'bold',
  },
});

export default Mypet;
