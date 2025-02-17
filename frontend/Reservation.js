import React, { useState, useEffect } from 'react';
import { View, Text } from "react-native";
import Header from './components/Header';
import StepIndicator from './components/Reservation_Steps';
import Dropdown from './components/Dropdown';
import NextButton from './components/NextButton';
import ReservationList from './components/ToDoList';
import styles from './styles/ReservationStyles';
import { FlatList } from 'react-native-gesture-handler';

const ReservationScreen = () => {
  const [step, setStep] = useState(1);
  const [reservationInfo, setInfo] = useState([]);
  const [pet, setSelectedPet] = useState(null);
  const [service, setSelectedService] = useState(null);
  const [size, setSize] = useState(null);
  const [serviceList, setService] = useState([
    {key:1, name: 'อาบน้ำ', price:27, status:0 },
    {key:2, name: 'ตัดขน', price:27, status:0 },
    {key:3, name: 'ฝากเลี้ยง', price:27, status:0 },
    {key:4, name: 'ฝึกสุนัข', price:27, status:0 },
    {key:5, name: 'ว่ายน้ำ', price:27, status:0 }
  ]);
  

  useEffect(() => {
    console.log("Pet",pet)
    if (pet && pet.weight) {
      if (pet.weight < 5) {
        setSize("XS");
      } else if (pet.weight >= 5.5 && pet.weight <= 12) {
        setSize("S");
      } else if (pet.weight >= 12 && pet.weight <= 18) {
        setSize("M");
      } else if (pet.weight > 18 && pet.weight <= 25) {
        setSize("L");
      } else if (pet.weight > 25 && pet.weight <= 41) {
        setSize("XL");
      } else {
        setSize("2XL");
      }
    }
  }, [pet]);



  const insertValue=(newValue)=>{
    setSelectedPet(newValue)
  }

  const updateState=()=>{
    setInfo([pet]);
    console.log("Res",reservationInfo)
  }

  return (
    <View style={styles.container}>
      <Header title={"จองบริการ"} />
      <StepIndicator currentStep={step} />

      {step === 1 && (
        <View style={styles.box}>
          <Text style={styles.box_header}>ข้อมูลสัตว์เลี้ยง</Text>
          
          <Dropdown insertValue={insertValue} />
          
          <View style={styles.size_box}>
            {pet && (
              <>
                {size && <Text style={styles.size_info}>ขนาดของน้อง: {size}</Text>}
              </>
            )}
          </View>
        </View>
      )}

      {step === 2 && (
        <View style={[styles.box, { height: 400 }]}>
          <Text style={styles.box_header}>เลือกบริการที่ต้องการ</Text>
          <FlatList
            data={serviceList}
            renderItem={({item})=>(
              <ReservationList item={item} setSelectedPet={setSelectedPet}/>
            )}
          />
          <View>
            <Text style={styles.box_header}>เลือกบริการ TAXI: </Text>
          </View>
          
        </View>
    
      )}

      {step === 3 && (
        <View style={[styles.box, { height: 400 }]}>
          <Text style={styles.box_header}>เลือกเวลา</Text>
        </View>
    
      )}
      {step === 4 && (
        <View style={styles.box}>
          <Text style={styles.box_header}>ยืนยันข้อมูลการจอง</Text>
        </View>
    
      )}
      <View style={styles.button_container}>
        <NextButton pet={pet} step={step} setStep={setStep} title="ย้อนกลับ" updateState={updateState}/>
        <NextButton pet={pet} step={step} setStep={setStep} title="ถัดไป" updateState={updateState}/>
      </View>

    </View>
  );
};

export default ReservationScreen;
