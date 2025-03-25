import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'flex-start',
    alignItems: 'center',
    paddingTop: 140,
  },
  boxContainer: {
    height: 110.12, 
    flexDirection: 'row', 
    alignItems: 'center', 
    borderBottomWidth: 1, 
    borderBottomColor: '#A7989E',
    width: '100%',
    paddingHorizontal: 15, 
  },
  imageContainer: {
    marginRight: 10, 
  },
  profileImage: {
    width: 95,
    height: 95,
    borderRadius: 47.5,
  },
  textContainer: {
    flex: 1,  
  },
  nameText: {
    color: '#005792',
    fontSize: 18,
    fontFamily: 'Unica One',
    fontWeight: '400',
    marginBottom: 5,
  },
  dateText: {
    color: '#98B9ED',
    fontSize: 15,
    fontFamily: 'Unica One',
    fontWeight: '400',
    marginBottom: 5,
  },
  timeText: {
    color: '#98B9ED',
    fontSize: 15,
    fontFamily: 'Unica One',
    fontWeight: '400',
  },
  cardContainer: {
    width: 382,
    height: 467,
    backgroundColor: '#FFF6F6',
    borderRadius: 10,
    padding: 20,
    justifyContent: 'center', 
    alignItems: 'center',     
    elevation: 4,  
    shadowColor: '#000', 
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.5,
    position: 'relative',
    marginTop: 10, 
  },
  cardTitle: {
    position: 'absolute', 
    top: 10,  
    left: 20, 
    fontSize: 15,
    color: '#005792',
    fontFamily: 'Unica One',
    fontWeight: '400',
    wordWrap: 'break-word', 
  },
  cardImage: {
    width: 95,
    height: 95,
    top : -55 ,
    borderRadius: 47.5, 
    overflow: 'hidden' 
  },
  cardName: {
    fontSize: 20,  
    color: '#005792',
    fontFamily: 'Unica One',
    fontWeight: '400',
    top : -45 ,
  },
  cardType: {
    width: '100%',
    textAlign: 'center',
    color: '#005792',
    fontSize: 15,
    fontFamily: 'Unica One',
    fontWeight: '400',
    top : -30,
  },
  cardTaxi: {
    width: '100%',
    textAlign: 'center',
    color: '#005792',
    fontSize: 15,
    fontFamily: 'Unica One',
    fontWeight: '400',
    top : -15,
  },
  infoContainer: {
    flexDirection: 'row',  
    justifyContent: 'center',
    alignItems: 'center', 
    gap: 70, 
    top : 10,
  },
  
  infoItem: {
    alignItems: 'center', 
  },
  
  cardIcon: {
    width: 50, 
    height: 50,
    marginBottom: 5, 
  },
  
  cardText: {
    color: '#005792',
    fontSize: 15,
    fontFamily: 'Unica One',
    fontWeight: '400',
    textAlign: 'center',
  },

  priceRow: {
    flexDirection: 'row', 
    alignItems: 'center', 
    justifyContent: 'center',
    top: 50,
    gap: 11, 
  },
  priceText: {
    fontSize: 15,
    color: '#005792',
    fontFamily: 'Unica One',
    fontWeight: '400',
  },
  priceBox: {
    width: 55,
    height: 26,
    backgroundColor: '#005792',
    borderRadius: 5,
    justifyContent: 'center',
    alignItems: 'center',
  },
  priceAmount: {
    fontSize: 15,
    color: 'white',
    fontFamily: 'Unica One',
    fontWeight: '400',
  },
  paymentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    top: 55,
    gap: 10,
  },
  paymentText: {
    fontSize: 15,
    color: '#005792',
    fontFamily: 'Unica One',
    fontWeight: '400',
  },
  paymentIcon: {
    width: 30,
    height: 30,
  },
  cancelButton: {
    position: 'absolute',
    top: 10,  
    right: 10,  
    backgroundColor: '#E93B81',  
    borderRadius: 15,  
    paddingVertical: 5,
    paddingHorizontal: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
    elevation: 3,
  },
  cancelButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: 'bold',
  },
  disabledButton: {
    backgroundColor: '#ccc' // สีปุ่มเมื่อถูกแบน
  }
  
});

export default styles;
