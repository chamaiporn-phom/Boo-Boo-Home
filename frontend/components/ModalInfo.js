import React, { useState, useContext} from 'react';
import {View, Text, TouchableOpacity, Modal, Image} from "react-native";
import { PetContext } from '../screen/Reservation';
import { useNavigation } from '@react-navigation/native';
import styles from '../styles/modalinfoStyles';

const ModalInfo = ({visible, onClose, onConfirm}) => {

    const navigation = useNavigation();

    return(
    <Modal visible={visible} transparent animationType="slide">
      <View style={styles.modalBackground}>
        <View style={styles.modalContainer}>
          <Text style={styles.modalTitle}>กรุณาจ่ายเงินภายในเวลาที่กำหนด</Text>

          <Image style={styles.img} source={require('../assets/QR_Payment.png')} />

          <Text style={[styles.modalTitle, {fontWeight:'normal'}]}>เหลือเวลาทำการ</Text>
          <Text style={[styles.modalTitle, {fontWeight:'normal'}]}>05:00</Text>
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
export default ModalInfo;