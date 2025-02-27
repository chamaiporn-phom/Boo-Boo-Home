import React from 'react';
import { View, Text } from 'react-native';
import styles from '../styles/reservation_stepsStyles';

const StepIndicator = ({ currentStep }) => {
  return (
    <View style={styles.container}>
      <View style={styles.stepcontainer}>
        <View style={[styles.stepCircle, currentStep === 1 && styles.activeStepCircle, currentStep > 1 && styles.beforeActiveStepCircle]} />
        <View style={[styles.stepLine, currentStep > 1 && styles.beforeActiveStepCircle]} />
        <View style={[styles.stepCircle, currentStep === 2 && styles.activeStepCircle, currentStep > 2 && styles.beforeActiveStepCircle]} />
        <View style={[styles.stepLine, currentStep > 2 && styles.beforeActiveStepCircle]} />
        <View style={[styles.stepCircle, currentStep === 3 && styles.activeStepCircle, currentStep > 3 && styles.beforeActiveStepCircle]} />
        <View style={[styles.stepLine, currentStep > 3 && styles.beforeActiveStepCircle]} />
        <View style={[styles.stepCircle, currentStep === 4 && styles.activeStepCircle, currentStep > 4 && styles.beforeActiveStepCircle]} />
        <View style={[styles.stepLine, currentStep > 4 && styles.beforeActiveStepCircle]} />
        <View style={[styles.stepCircle, currentStep === 5 && styles.activeStepCircle, currentStep > 5 && styles.beforeActiveStepCircle]} />
      </View>
      
      <View>
        <Text style={styles.stepText}>
            {currentStep === 1 &&'STEP 1: Select Pet'}
            {currentStep === 2 &&'STEP 2: Select Resevation details'}
            {currentStep === 3 &&'STEP 3: Select Date & Time'}
            {currentStep === 4 &&'STEP 4: Select Confirmation'}
            {currentStep === 5 &&'STEP 5: Choose payment'}
        </Text>
      </View>
      

    </View>
  );
};

export default StepIndicator;
