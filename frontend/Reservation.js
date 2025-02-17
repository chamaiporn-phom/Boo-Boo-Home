import React, { useState, useEffect, createContext, useContext } from 'react';
import { View, Text } from "react-native";
import Header from './components/Header';
import StepIndicator from './components/Reservation_Steps';
import Dropdown from './components/Dropdown';
import NextButton from './components/NextButton';
import ReservationList from './components/ToDoList';
import styles from './styles/ReservationStyles';
import { FlatList } from 'react-native-gesture-handler';

export const PetContext = createContext();

const ReservationScreen = () => {
  const [step, setStep] = useState(1);
  const [reservationInfo, setInfo] = useState();
  const [pet, setSelectedPet] = useState(null);
  const [size, setSize] = useState(null);
  const [service,setService] =useState(null);
  const [taxiService,setTaxiService] =useState(null);

  const [allInfo, setAllInfo] = useState(
    {pet_id:null,service_name:null,pet_taxi:null,date:null,time:null});
  
  const serviceList =[
    {key:1, name: 'อาบน้ำ', price:27, status:'อาบน้ำ' },
    {key:2, name: 'ตัดขน', price:27, status:'ตัดขน' },
    {key:3, name: 'ฝากเลี้ยง', price:27, status:'ฝากเลี้ยง' },
    {key:4, name: 'ฝึกสุนัข', price:27, status:'ฝึกสุนัข' },
    {key:5, name: 'ว่ายน้ำ', price:27, status:'ว่ายน้ำ' }
  ];

  const serviceListTaxi = [
    {key: 1, name: 'เรียกรถมารับ', price: 200, status: true },
    {key: 2, name: 'ไปส่งเอง', price: 0, status: false }
  ];

  //console.log("AllInfo",allInfo)
  

  const insertReservationInfo = (reservationInfo) => {
    if (reservationInfo) {
      //console.log("ReservationInfo", reservationInfo);
      if (reservationInfo.key) {
        setAllInfo((prevInfo) => ({
          ...prevInfo,
          pet_id: reservationInfo.key,
        }));
      }
      else if (reservationInfo.taxi !== null){
        setAllInfo((prevInfo) => ({
          ...prevInfo,
          service_name: reservationInfo.service,
          pet_taxi: reservationInfo.taxi
        }));
      }
    }
  };

  useEffect(() => {
    //console.log("Pet",pet)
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

  useEffect(() => {
    if (service && taxiService) {
      {
        if (taxiService === 'เรียกรถมารับ'){
          setSelectedPet({service: service, taxi:true})
        }
        else {
          setSelectedPet({service: service, taxi:false})
        }
      } 
    }
  }, [service && taxiService]);

  return (
      <View style={styles.container}>
        <Header title={"จองบริการ"} />
        <StepIndicator currentStep={step} />

        {step === 1 && (
          <View style={styles.box}>
            <Text style={styles.box_header}>ข้อมูลสัตว์เลี้ยง</Text>

            <PetContext.Provider value={{pet, setSelectedPet}}>
              <Dropdown/>
            </PetContext.Provider>
            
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
          <PetContext.Provider value={{pet, setSelectedPet}}>
            <View style={[styles.box, { height: 350 }]}>
              <Text style={styles.box_header}>เลือกบริการที่ต้องการ</Text>
              <FlatList
                data={serviceList}
                renderItem={({item})=>(
                  <ReservationList 
                  item={item}
                  selectedService={service}
                  setService={setService}
                  isTaxiService={false}
                  />)}
                keyExtractor={(item) => item.key.toString()}
                />
              <Text style={styles.box_header}>เลือกบริการ TAXI: </Text>
              <View>
                <FlatList
                  data={serviceListTaxi} 
                  renderItem={({ item }) => (
                    <ReservationList 
                      item={item}
                      selectedService={taxiService}
                      setService={setTaxiService}
                      isTaxiService={true} 
                      />)}
                  keyExtractor={(item) => item.key.toString()}
                />
              </View>
            </View>
          </PetContext.Provider>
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
          <PetContext.Provider value={{reservationInfo, setInfo}}>
            <NextButton pet={pet} step={step} setStep={setStep} title="ย้อนกลับ"/>
            <NextButton pet={pet} step={step} setStep={setStep} title="ถัดไป" insertReservationInfo={insertReservationInfo}/>
          </PetContext.Provider>
        </View>

      </View>
  );
};

export default ReservationScreen;
