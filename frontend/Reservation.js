import React, { useState } from 'react';
import { View, Text, TouchableOpacity} from "react-native";
import Header from './components/Header';
import StepIndicator from './components/Reservation_Steps';
import styles from './styles/ReservationStyles';

const ReservationScreen = () => {
  const [step, setStep] = useState(1);
  return (
    <View style={styles.container}>
      <Header title={"จองบริการ"} />
      <StepIndicator currentStep={step}/>

      {step === 1 && (
        <View>

        </View>
      )}
    </View>
  );
};

export default ReservationScreen;