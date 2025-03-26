import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'flex-start',
    alignItems: 'center',
    padding: 0,
    top:0,
  },
  text: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  boxContainer: {
    width: '100%',
    height: 88.17,
    backgroundColor: 'rgba(182, 201, 240, 0.15)',
    borderBottomWidth: 1,
    borderBottomColor: '#A7989E',
    marginBottom: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  messageContainer: {
    flexDirection: 'row', 
    alignItems: 'center',
    paddingRight: 20,
  },
  profileImage: {
    width: 48.04,  
    height: 48.04,
    borderRadius: 100, 
    marginRight: 10, 
  },
  username: {
    color: '#98B9ED',
    fontSize: 16,
    fontFamily: 'Wendy One',
    fontWeight: '400',
    left: 11,
  },
  time: {
    color: '#98B9ED',
    fontSize: 15,
    fontFamily: 'Unica One',
    fontWeight: '400',
    wordWrap: 'break-word',
    top: -10,
    left : 70,
  },
  notificationBox: {
    width: '100%',
    padding: 10,
    borderRadius: 5,
    borderBottomWidth: 1,
    borderBottomColor: '#A7989E',
    marginBottom: 2,
    top : 130,
  }
});

export default styles;