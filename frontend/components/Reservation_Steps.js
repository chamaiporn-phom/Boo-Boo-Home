import React from 'react';
import { View, Text } from 'react-native';
import styles from '../styles/reservation_stepsStyles';

const StepIndicator = ({ currentStep }) => {
  return (
    <View style={styles.container}>
      {/* ✅ แสดงชื่อ Step */}
      <View style={styles.stepTextContainer}>
        <Text style={styles.stepText}>ข้อมูลสัตว์</Text>
        <Text style={[styles.stepText, {paddingHorizontal:10}]}>ตัวเลือก</Text>
        <Text style={[styles.stepText, {paddingHorizontal:10}]}>ข้อมูลการนัด</Text>
        <Text style={styles.stepText}>ยืนยัน</Text>
      </View>

      {/* ✅ แสดงเส้นและจุดสถานะของ Step */}
      <View style={styles.stepIndicatorContainer}>
        {/* ✅ เส้นเชื่อมระหว่าง Step */}
        <View style={[styles.stepLine, { width: 37, left: 16 }]} />
        <View style={[styles.stepLine, { width: 41, left: 70 }]} />
        <View style={[styles.stepLine, { width: 41, left: 130 }]} />

        {/* ✅ วงกลมของแต่ละ Step */}
        <View style={[styles.stepCircle, currentStep >= 1 && styles.activeStepCircle]} />
        <View style={[styles.stepCircle, { marginLeft: 30 }, currentStep >= 2 && styles.activeStepCircle]} />
        <View style={[styles.stepCircle, { marginLeft: 40 }, currentStep >= 3 && styles.activeStepCircle]} />
        <View style={[styles.stepCircle, { marginLeft: 40 }, currentStep >= 4 && styles.activeStepCircle]} />
      </View>
    </View>
  );
};

export default StepIndicator;
