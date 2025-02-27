import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  container: {
    marginTop: 150,
    width: 'auto',
    height: 'auto',
    alignSelf: 'center',
  },
  stepText: {
    marginTop:10,
    fontSize: 15,
    fontFamily: 'Unica One',
    fontWeight: '400',
    color: '#A7989E',
    alignSelf: 'center',
  },
  stepcontainer:{
    flexDirection:'row'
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
    backgroundColor: '#005792',
  },
  beforeActiveStepCircle: {
    backgroundColor: '#F875AA',
    borderColor: '#F875AA',
  },
  stepLine:{
    height:3,
    width:40,
    backgroundColor:'#005792',
    alignSelf:'center',
  }

});

export default styles;
