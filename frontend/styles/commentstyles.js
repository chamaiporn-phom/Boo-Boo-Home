import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  commentContainer: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    height: 54,
    paddingHorizontal: 9,
    paddingVertical: 10,
    backgroundColor: 'rgba(96.69, 96.69, 96.69, 0.44)',
    borderTopWidth: 1, 
    borderTopColor: '#A7989E',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    zIndex: 10,
  },
  commentHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
  },
  profileImage: {
    width: 34,
    height: 34,
    borderRadius: 100,
    left : -3,
  },
  textInputWrapper: {
    flex: 1,
    height: 37,
    backgroundColor: '#D9D9D9',
    borderRadius: 20,
    paddingHorizontal: 16,
    left : 1,
    paddingTop: 3,
    paddingBottom: 3,
  },
  sendImage :{
    width: 25,
    height: 25,
    left : 3,
  },
  textcom: {
    color: '#005792',
    fontSize: 18,
    fontFamily: 'Unica One', 
    fontWeight: '400',
    paddingVertical: 10,
    paddingLeft: 10,
    backgroundColor: '#fff',
    top: 120,
    bottom : 20,
  }
});

export default styles;