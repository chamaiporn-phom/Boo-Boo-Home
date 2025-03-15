import React, { useState, useEffect, createContext} from 'react';
import { View, Text, Image } from "react-native";
import Header from '../components/Header';
import StepIndicator from '../components/Reservation_Steps';
import Dropdown from '../components/Dropdown';
import NextButton from '../components/NextButton';
import ReservationList from '../components/ToDoList';
import Datepicker from '../components/DatePicker';
import styles from '../styles/ReservationStyles';
import { FlatList } from 'react-native-gesture-handler';

export const PetContext = createContext();

const ReservationScreen = () => {
  const [step, setStep] = useState(1);
  const [reservationInfo, setInfo] = useState();
  const [pet, setSelectedPet] = useState(null);
  const [size, setSize] = useState(null);
  const [price, setPrice] = useState({service:null,taxi:null});
  const [service,setService] =useState(null);
  const [taxiService,setTaxiService] =useState(null);
  const [date,setDate]= useState(null)
  const [time,setTime]= useState(null)
  const [payment, setPayment]= useState(null)
  const [memory, setMemory]= useState(null)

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

  const serviceTime = [
    //XS-S (1 ชั่วโมง)
    { key: 1, name: '09:00-10:00' },
    { key: 2, name: '10:00-11:00' },
    { key: 3, name: '11:00-12:00' },
    { key: 4, name: '13:00-14:00' },
    { key: 5, name: '14:00-15:00' },
    { key: 6, name: '15:00-16:00' },
    { key: 7, name: '16:00-17:00' },
    { key: 8, name: '17:00-18:00' },
  
    //M-L (2 ชั่วโมง)
    { key: 9, name: '09:00-11:00' },
    { key: 10, name: '10:00-12:00' },
    { key: 11, name: '13:00-15:00' },
    { key: 12, name: '14:00-16:00' },
    { key: 13, name: '15:00-17:00' },
    { key: 14, name: '16:00-18:00' },
  
    //XL-XXL (3 ชั่วโมง)
    { key: 15, name: '09:00-12:00' },
    { key: 16, name: '13:00-16:00' },
    { key: 17, name: '15:00-18:00' }
  ];

  const paymentType = [
    { key: 1, name: 'เงินสด' },
    { key: 2, name: 'Promtpay' },
    { key: 3, name: 'Credit card' },
  ]

  const getFilteredServiceTime = () => {
    if (size === 'XS' || size === 'S') return serviceTime.slice(0, 8);
    if (size === 'M' || size === 'L') return serviceTime.slice(8, 14);
    if (size === 'XL' || size === '2XL') return serviceTime.slice(14);
    return serviceTime; // ถ้าไม่มีเงื่อนไข ให้แสดงทั้งหมด
  };

  const insertReservationInfo = (reservationInfo) => {
    if (reservationInfo) {
      console.log("ReservationInfo:", reservationInfo);
 
      if (reservationInfo.key) {
        console.log("Pass1")
        setAllInfo((prevInfo) => ({
          ...prevInfo,
          pet_id: reservationInfo.key,
        }));
      }
      else if (reservationInfo.service){
        console.log("Pass2")
        setAllInfo((prevInfo) => ({
          ...prevInfo,
          service_name: reservationInfo.service,
          pet_taxi: reservationInfo.taxi
        }));
      }
      else if (reservationInfo.time){
        console.log("Pass3")
        setAllInfo((prevInfo) => ({
          ...prevInfo,
          date: reservationInfo.date,
          time: reservationInfo.time
        }));
      }
    }
    setMemory(null);
  };

  useEffect(() => {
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
    setMemory(pet);
  }, [pet]);

  useEffect(() => {
    if (service && taxiService) {
      {
        if (taxiService === 'เรียกรถมารับ'){
          setMemory({service: service, taxi:true})
        }
        else {
          setMemory({service: service, taxi:false})
        }
      } 
    }
  }, [service && taxiService]);

  useEffect(() => {
    if (time && date) {
      setMemory({time: time, date:date})
    }
  }, [time && date]);

  useEffect(() => {

    if(allInfo.service_name === 'อาบน้ำ'){
      if(size === 'XS'){
        setPrice({service:300});
      }
      else if(size === 'S'){
        setPrice({service:500});
      }
      else if(size === 'M'){
        setPrice({service:700});
      }
      else if(size === 'L'){
        setPrice({service:850});
      }
      else if(size === 'XL'){
        setPrice({service:1000});
      }
      else if(size === '2XL'){
        setPrice({service:1350});
      }
    }
    else if(allInfo.service_name === 'ตัดขน'){
      if(size === 'XS'){
        setPrice({service:300});
      }
      else if(size === 'S'){
        setPrice({service:450});
      }
      else if(size === 'M'){
        setPrice({service:600});
      }
      else if(size === 'L'){
        setPrice({service:750});
      }
      else if(size === 'XL'){
        setPrice({service:900});
      }
      else if(size === '2XL'){
        setPrice({service:1050});
      }
    }
    else if(allInfo.service_name === 'ฝากเลี้ยง'){
      if(size === 'XS'){
        setPrice({service:300});
      }
      else if(size === 'S'){
        setPrice({service:350});
      }
      else if(size === 'M'){
        setPrice({service:400});
      }
      else if(size === 'L'){
        setPrice({service:450});
      }
      else if(size === 'XL'){
        setPrice({service:500});
      }
      else if(size === '2XL'){
        setPrice({service:550});
      }
    }
    else if(allInfo.service_name === 'ฝึกสุนัข'){
      setPrice({service:1200});
    }
    else if(allInfo.service_name === 'ว่ายน้ำ'){
      if(size === 'XS'){
        setPrice({service:400});
      }
      else if(size === 'S'){
        setPrice({service:450});
      }
      else if(size === 'M'){
        setPrice({service:550});
      }
      else if(size === 'L'){
        setPrice({service:650});
      }
      else if(size === 'XL'){
        setPrice({service:700});
      }
      else if(size === '2XL'){
        setPrice({service:850});
      }
    }
  }, [allInfo.service_name]);
    

  console.log("AllInfo:",allInfo)
  console.log("Memory:",memory)
  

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
        <View style={[styles.box, { height: 320 }]}>
          <Text style={styles.box_header}>เลือกบริการที่ต้องการ</Text>
          <FlatList
            data={serviceList}
            renderItem={({item})=>(
              <ReservationList 
              item={item}
              selectedService={service}
              setService={setService}
              isTaxiService={false}
              isTimeService={false}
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
                  isTimeService={false} 
                  />)}
              keyExtractor={(item) => item.key.toString()}
            />
          </View>
        </View>

    )}

      {step === 3 && (
        <View style={[styles.box, {height:320}]}>
          <Text style={styles.box_header}>เลือกวันที่</Text>
          <PetContext.Provider value={{date, setDate}}>
            <Datepicker/>
          </PetContext.Provider>
          <Text style={[styles.box_header, {marginTop:80}]}>เลือกช่วงเวลา: </Text>
            <FlatList
              data={getFilteredServiceTime()}
              renderItem={({item})=>(
                <ReservationList 
                item={item}
                selectedService={time}
                setService={setTime}
                isTaxiService={false}
                isTimeService={true}
                />)}
              keyExtractor={(item) => item.key.toString()}
              contentContainerStyle={{ flexDirection: 'row', flexWrap: 'wrap' }} 
              />
            
        </View>
    
      )}
      {step === 4 && (
        <View style={[styles.box, {height:320}]}>
          <Text style={styles.box_header}>ยืนยันข้อมูลการจอง</Text>
          <View style={[styles.reservationDetail,{marginTop:10}]}>
            <Text style={[styles.size_info, {fontSize:16}]}>บริการ: {allInfo.service_name} บาท</Text>
          </View>
            <View style={[styles.reservationDetail,{marginTop:0}]}>
              <Text style={[styles.size_info, {fontSize:16}]}>บริการ Taxi:
                {allInfo.taxiService === true ? "รับ" : "ไม่รับ"}
            </Text>
          </View>
          <View style={styles.reservationResult}>
            <View style={styles.reservationDetail}>
              <Image 
                source={require('./../assets/solar_calendar-bold.png')} 
              />
              <Text style={[styles.size_info, {fontSize:16}]}>{allInfo.date}</Text>
            </View>
            <View style={styles.reservationDetail}>
              <Image 
                source={require('./../assets/tabler_clock-filled.png')} 
              />
              <Text style={[styles.size_info, {fontSize:16}]}>{allInfo.time}</Text>
            </View>
          </View>
          <View style={styles.reservationDetail}>
              <Image 
                source={require('./../assets/symbols_pets.png')} 
              />
              <Text style={[styles.size_info, {fontSize:16}]}>{allInfo.pet_id}</Text>
            </View>
        </View>
    
      )}
      {step === 5 && (
        <View style={[styles.box, {height:400}]}>
          <Text style={styles.box_header}>รายละเอียดค่าใช้จ่าย</Text>
          <Text style={[styles.size_info, {fontSize:16}, {margin:10}, {marginBottom:0}]}>บริการ: {allInfo.service_name} {price.service}</Text>
          <Text style={[styles.size_info, {fontSize:16}, {margin:10}, {marginBottom:0}]}>บริการ Taxi:{allInfo.taxiService === true ? "รับ" : "ไม่รับ"} {price.taxi}</Text>
          <Text style={styles.box_header}>เลือกประเภทการจ่ายเงิน</Text>
          <FlatList
            data={paymentType}
            renderItem={({item})=>(
              <ReservationList 
              item={item}
              selectedService={payment}
              setService={setPayment}
              isTaxiService={false}
              isTimeService={false}
              />)}
            keyExtractor={(item) => item.key.toString()}
            />
        </View>
    
      )}
      <View style={[styles.button_container, { justifyContent: step === 1 ? 'flex-end' : 'space-between' } ]}>
          <PetContext.Provider value={{reservationInfo, setInfo}}>
          {step !== 1 && (<NextButton memory={memory} step={step} setStep={setStep} title="ย้อนกลับ" />)}
            <NextButton memory={memory} step={step} setStep={setStep} title="ถัดไป" insertReservationInfo={insertReservationInfo}/>
          </PetContext.Provider>
      </View>
    </View>
  );
};

export default ReservationScreen;