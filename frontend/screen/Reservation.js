import React, { useState, useEffect, createContext} from 'react';
import { View, Text, Image } from "react-native";
import Header from '../components/Header';
import StepIndicator from '../components/Reservation_Steps';
import Dropdown from '../components/Dropdown';
import NextButton from '../components/NextButton';
import ReservationList from '../components/ToDoList';
import Datepicker from '../components/DatePicker';
import ImageList from '../components/ImageSelect';
import {ModalInfo, ModalLoading, ModalSuccess} from '../components/ModalInfo';
import styles from '../styles/ReservationStyles';
import { FlatList } from 'react-native-gesture-handler';

export const PetContext = createContext();

const ReservationScreen = () => {
  const [step, setStep] = useState(1);
  const [reservationInfo, setInfo] = useState();
  const [pet, setSelectedPet] = useState(null);
  const [size, setSize] = useState(null);
  const [price, setPrice] = useState({service: null,taxi: null});
  const [service,setService] =useState(null);
  const [taxiService,setTaxiService] =useState(null);
  const [date,setDate]= useState(null);
  const [time,setTime]= useState(null);
  const [payment, setPayment]= useState(null);
  const [modalVisibleFirst, setModalVisibleFirst] = useState(false);
  const [modalVisibleSecond, setModalVisibleSecond] = useState(false);
  const [modalVisibleThird, setModalVisibleThird] = useState(false);
  const [memory, setMemory]= useState(null);

  const [allInfo, setAllInfo] = useState(
    {pet_id:null, service_name:null, pet_taxi:null, date:null, time:null, payment:null});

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
    { key: 1, name: 'Cash', image: require('../assets/Cash.png') },
    { key: 2, name: 'Promtpay', image: require('../assets/Promtpay.png') },
    { key: 3, name: 'Paypal', image: require('../assets/Paypal.png') },
    { key: 4, name: 'SCB', image: require('../assets/SCB.png') },
    { key: 5, name: 'KTB', image: require('../assets/KTB.png') },
    { key: 6, name: 'Kplus', image: require('../assets/Kplus.png') },
  ];
  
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
      else if (reservationInfo.payment){
        console.log("Pass 4")
        if (reservationInfo.payment === 'Promtpay'){
          setModalVisibleFirst(true);
          setTimeout(() => {
            insertReservationInfo();
            setModalVisibleFirst(false);
            setTimeout(() => {
              setModalVisibleSecond(true);
            }, 1000); // รอให้ ModalInfo ปิดสนิทก่อน
          }, 2000);
        }
        else if (reservationInfo.payment === 'Cash'){
          setModalVisibleSecond(true);
        }
        else{
          setModalVisibleThird(true);
          setTimeout(() => {
            insertReservationInfo();
            setModalVisibleThird(false);
            setTimeout(() => {
              setModalVisibleSecond(true);
            }, 1000); // รอให้ ModalInfo ปิดสนิทก่อน
          }, 2000);
        }
        setAllInfo((prevInfo) => ({
          ...prevInfo,
          payment: reservationInfo.payment,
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
    if (payment) {
      setMemory({payment: payment})
    }
  }, [payment]);

  useEffect(() => {
    let priceService = 0;
    let priceTaxi = allInfo.pet_taxi ? 500 : 0;
  
    const servicePrices = {
      'อาบน้ำ': { XS: 300, S: 500, M: 700, L: 850, XL: 1000, '2XL': 1350 },
      'ตัดขน': { XS: 300, S: 450, M: 600, L: 750, XL: 900, '2XL': 1050 },
      'ฝากเลี้ยง': { XS: 300, S: 350, M: 400, L: 450, XL: 500, '2XL': 550 },
      'ฝึกสุนัข': { XS: 1200, S: 1200, M: 1200, L: 1200, XL: 1200, '2XL': 1200 },
      'ว่ายน้ำ': { XS: 400, S: 450, M: 550, L: 650, XL: 700, '2XL': 850 },
    };
  
    if (allInfo.service_name && size) {
      priceService = servicePrices[allInfo.service_name]?.[size] || 0;
    }
  
    setPrice({ service: priceService, taxi: priceTaxi });
  
  }, [allInfo.service_name, size, allInfo.pet_taxi]);

    

  console.log("AllInfo:",allInfo)
  console.log("Memory:",memory)
  console.log(price)
  

  return (
    <View style={styles.container}>
    <Header title={"จองบริการ"} />
    <StepIndicator currentStep={step} />

    {step === 1 && (
      <View style={styles.box}>

        <Text style={styles.box_header}>ข้อมูลสัตว์เลี้ยง :</Text>
        <View style={styles.box_info}>
          <PetContext.Provider value={{pet, setSelectedPet}}>
            <Dropdown/>
          </PetContext.Provider>
        </View>
        <View style={styles.button_box}>
          <PetContext.Provider value={{pet, setSelectedPet}}>
          <NextButton memory={memory} step={step} setStep={setStep} title="เพิ่มสัตว์เลี้ยง" insertReservationInfo={insertReservationInfo}/>
          </PetContext.Provider>
        </View>

        {/*
        <View style={styles.size_box}>
          {pet && (
            <>
              {size && <Text style={styles.size_info}>ขนาดของน้อง: {size}</Text>}
            </>
          )}
        </View>
        */}
      </View>
    )}

    {step === 2 && (
        <View style={styles.box}>

          <Text style={styles.box_header}>เลือกบริการที่ต้องการ :</Text>
          <View style={[styles.box_info, {marginBottom:20}]}>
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
          </View>

          <Text style={styles.box_header}>เลือกบริการ TAXI: </Text>
          <View style={styles.box_info}>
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
        <View style={styles.box}>

          <Text style={styles.box_header}>เลือกวันที่ :</Text>
          <View style={[styles.box_info, {marginBottom:20}]}>
            <PetContext.Provider value={{date, setDate}}>
              <Datepicker/>
            </PetContext.Provider>
          </View>

          <Text style={[styles.box_header, {marginTop:80}]}>เลือกช่วงเวลา :</Text>
          <View style={[styles.box_info, {marginBottom:20}]}>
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
              contentContainerStyle={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center' }} 
              />
          </View>
            
        </View>
    
      )}
      {step === 4 && (
        <View style={styles.box}>

          <Text style={styles.box_header}>ยืนยันข้อมูลการจอง :</Text>
          <View style={[styles.box_info, {marginBottom:20}]}>
            <View style={[styles.box_reservation_detail,{borderStartEndRadius:0,borderEndEndRadius:0}]}>
              <Text style={[styles.box_header, {marginLeft: 48}]}>บริการ : <Text style={styles.box_text}>{allInfo.service_name}</Text>
              </Text>
            </View>
            <View style={[styles.box_reservation_detail,{borderStartStartRadius:0,borderEndStartRadius:0,backgroundColor: '#DFECFF'}]}>
            <Text style={styles.box_header}>บริการ Taxi : <Text style={styles.box_text}>{allInfo.taxiService === true ? "รับ" : "ไม่รับ"}</Text>
              </Text>
            </View>
          </View>

          <View style={styles.box_reservation}>
            <View style={[{alignItems:'center'}]}>
            <Image style={[{width:60, height:60}]} 
                source={require('./../assets/solar_calendar-bold.png')} 
              />
              <Text style={[styles.box_header,{fontSize:16}]}>{allInfo.date}</Text>
            </View>

            <View style={[{alignItems:'center'}]}>
            <Image style={[{width:60, height:60}]}
                source={require('./../assets/tabler_clock-filled.png')} 
              />
              <Text style={[styles.box_header,{alignSelf:'center',fontSize:16}]}>{allInfo.time}</Text>
            </View>

            <View style={[{alignItems:'center'}]}>
              <Image style={[{width:60, height:60}]}
                source={require('./../assets/symbols_pets.png')} 
              />
              <Text style={[styles.box_header,{alignSelf:'center',fontSize:16}]}>{allInfo.pet_id}</Text>
            </View>
          </View>

        </View>

  
    
      )}
      {step >= 5 && (
        <View style={styles.box}>
          <Text style={styles.box_header}>รายละเอียดค่าใช้จ่าย :</Text>
          <View style={[styles.box_info, {marginBottom:20}]}>

            <View style={[styles.box_reservation_detail,{borderStartEndRadius:0,borderEndEndRadius:0, borderBottomColor:'white', borderBottomWidth: 2}]}>
              <Text style={[styles.box_header, {marginLeft: 48}]}>บริการ : <Text style={styles.box_text}>{allInfo.service_name} {price.service} บาท</Text>
              </Text>
            </View>

            <View style={[styles.box_reservation_detail,{borderRadius: 0, borderBottomColor:'white', borderBottomWidth: 2}]}>
              <Text style={styles.box_header}>บริการ Taxi : <Text style={styles.box_text}>{allInfo.pet_taxi ? `รับ: ${price.taxi} บาท` : "ไม่รับ"}</Text>
              </Text>
            </View>

            <View style={[styles.box_reservation_detail,{borderStartStartRadius:0,borderEndStartRadius:0, justifyContent:'center', backgroundColor: '#DFECFF'}]}>
              <Text style={[styles.box_header]}>ยอดรวม: {`${price.service + price.taxi} บาท`}</Text>
            </View>

          </View>

          <Text style={styles.box_header}>เลือกประเภทการจ่ายเงิน :</Text>
          <View style={styles.box_info}>
            <FlatList
              data={paymentType}
              renderItem={({item})=>(
                <ImageList
                item={item}
                selectedService={payment}
                setService={setPayment}
                isTaxiService={false}
                isTimeService={false}
                />)}
              keyExtractor={(item) => item.key.toString()}
              contentContainerStyle={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center' }} 
              />
            </View>
        </View>
      )}
      <View style={[styles.button_container, { justifyContent: step === 1 ? 'flex-end' : 'space-between' } ]}>
          <PetContext.Provider value={{reservationInfo, setInfo}}>
          {step !== 1 && (<NextButton memory={memory} step={step} setStep={setStep} title="ย้อนกลับ" />)}
            <NextButton memory={memory} step={step} setStep={setStep} title={step === 5 ? "ยืนยัน" : "ถัดไป"} insertReservationInfo={insertReservationInfo}/>
          </PetContext.Provider>
      </View>

      <ModalInfo
        visible={modalVisibleFirst} 
        onClose={() => setModalVisibleFirst(false)} 
        onConfirm={() => {
          insertReservationInfo();
          setModalVisibleFirst(false);
        }} 
      />

      <ModalSuccess
        visible={modalVisibleSecond} 
        onClose={() => setModalVisibleSecond(false)} 
        onConfirm={() => {
          insertReservationInfo();
          setModalVisibleSecond(false);
        }} 
      />

      <ModalLoading
        visible={modalVisibleThird} 
        onClose={() => setModalVisiblemodalVisibleThird(false)} 
        onConfirm={() => {
          insertReservationInfo();
          setModalVisiblemodalVisibleThird(false);
        }} 
      /> 

    </View>
  );
};

export default ReservationScreen;