import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  commentContainer: {
    position: 'absolute', // ทำให้ View ติดอยู่ที่ตำแหน่งที่กำหนด
    bottom: 0, // ให้อยู่ล่างสุดของหน้าจอ
    width: '100%', // ทำให้กว้างเต็มจอ
    height: 54,
    paddingLeft: 9,
    paddingRight: 9,
    paddingTop: 10,
    paddingBottom: 10,
    backgroundColor: 'rgba(96.69, 96.69, 96.69, 0.44)',
    borderTopWidth: 1, // ใช้ borderTop แทน borderBottom
    borderTopColor: '#A7989E',
    flexDirection: 'column',
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
    gap: 10,
  },
  commentHeader: {
    justifyContent: 'flex-start',
    alignItems: 'center',
    gap: 10,
    flexDirection: 'row',
  },
  profileImage: {
    width: 34,
    height: 34,
    borderRadius: 100,
  },
  textInputWrapper: {
    width: 340,
    height: 37,
    backgroundColor: '#D9D9D9',
    borderRadius: 20,
    borderBottomWidth: 0,
    borderBottomColor: '#A7989E',
  },
  commentText: {
    position: 'absolute',
    left: 58,
    top: 10,
    color: '#807477',
    fontSize: 13,
    fontFamily: 'Unica One',
    fontWeight: '400',
    wordWrap: 'break-word',
  },
  sendImage :{
    width: 28,
    height: 28,
  },
  textcom : {
    width: 132, 
    color: '#005792', 
    fontSize: 18, 
    fontFamily: 'Unica One', 
    fontWeight: '400',
    top : 120,
    left : 10,
  }
});

export default styles;
