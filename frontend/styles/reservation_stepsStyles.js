import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  container: {
    width: 220,
    height: 'auto',
    position: 'relative',
    justifyContent: 'center',
    alignSelf: 'center',
    marginTop: 150
    
  },
  stepTextContainer: {
    width: 201,
    //height: 12,
    position: 'absolute',
    top: 18,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  stepText: {
    fontSize: 11,
    fontFamily: 'Unica One',
    fontWeight: '400',
    color: '#A7989E',
    
  },
  stepIndicatorContainer: {
    width: 182,
    height: 15,
    position: 'absolute',
    
    left: 13,
    flexDirection: 'row',
    alignItems: 'center',
  },
  stepLine: {
    height: 4,
    backgroundColor: '#005792',
    position: 'absolute',
  },
  stepCircle: {
    width: 20,
    height: 20,
    borderRadius: 9999,
    borderWidth: 3,
    borderColor: '#005792',
    backgroundColor: 'transparent',
  },
  activeStepCircle: {
    backgroundColor: '#005792', // Step ที่กำลังดำเนินการ
  },
});

export default styles;
