import React, { useState, useContext} from 'react';
import {View, Text, TouchableOpacity, Modal, Image} from "react-native";
import { PetContext } from '../screen/Reservation';
import { useNavigation } from '@react-navigation/native';
import styles from '../styles/modalinfoStyles';

const ModalInfo = ({visible, onClose}) => {
    return(
    <Modal visible={visible} transparent animationType="slide">
      <View style={styles.modalBackground}>
        <View style={[styles.modalContainer, {height: 500}]}>
          <Text style={styles.modalTitle}>กรุณาจ่ายเงินภายในเวลาที่กำหนด</Text>

          <Image style={styles.img} source={require('../assets/QR_Payment.png')} />

          <Text style={styles.modalText}>เหลือเวลาทำการ</Text>
          <Text style={styles.modalText}>05:00</Text>
          <View style={styles.buttonRow}>
            <TouchableOpacity style={[styles.modalButton, styles.cancelButton]} onPress={onClose}>
              <Text style={styles.buttonText}>ยกเลิก</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
    );
};

const ModalLoading = ({visible, onClose}) => {
  return(
  <Modal visible={visible} transparent animationType="slide">
    <View style={styles.modalBackground}>
      <View style={[styles.modalContainer]}>
        <Text style={styles.modalTitle}>กรุณารอการดำเนินการซักครู่..</Text>
        <View style={styles.buttonRow}>
          <TouchableOpacity style={[styles.modalButton, styles.cancelButton]} onPress={onClose}>
            <Text style={styles.buttonText}>ยกเลิก</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  </Modal>
  );
};

const ModalSuccess = ({ visible, onClose }) => {
    const navigation = useNavigation();
    return (
      <Modal visible={visible} transparent animationType="slide">
        <View style={styles.modalBackground}>
          <View style={styles.modalContainer}>
            <Text style={styles.modalTitle}>การจองเสร็จสิ้น</Text>
            <Text style={styles.modalText}>ขอบคุณที่จองบริการกับเรา สามารถติดต่อแอดมินได้หน้าเมนู "ติดต่อเรา"</Text>
  
            <View style={styles.buttonRow}>
              <TouchableOpacity style={[styles.modalButton, styles.confirmButton]} 
                onPress={() => {
                  navigation.navigate('Home');
                  onClose();  // ปิด Modal
                }}>
                <Text style={styles.buttonText}>ยืนยัน</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    );
};

export {ModalInfo, ModalSuccess, ModalLoading};