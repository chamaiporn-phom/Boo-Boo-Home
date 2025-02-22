import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  container: {
    flexDirection: 'column',
    justifyContent: 'flex-start',
    alignItems: 'flex-end',
    display: 'inline-flex',
  },
  header: {
    top: 130,
    left: 20,
    alignSelf: 'stretch',
    height: 98.59,
    flexDirection: 'row',  // เปลี่ยนจาก 'column' เป็น 'row'
    justifyContent: 'space-between',  // จัดตำแหน่งให้อยู่ห่างกัน
    alignItems: 'center',  // จัดแนวให้กลาง
    gap: 20,
    display: 'flex',
  },
  avatar: {
    width: 57.59,
    height: 57.59,
    borderRadius: 200,
  },
  headerText: {
    flex: 1,  // ให้ช่องนี้ขยายเพื่อจัดวางข้อความไปทางซ้าย
    marginRight: 10,  // เพิ่มระยะห่างเล็กน้อยระหว่างข้อความและปุ่ม
  },
  username: {
    textAlign: 'left',  // จัดข้อความไปทางซ้าย
    color: '#807477',
    fontSize: 20,
    fontFamily: 'Unica One',
    fontWeight: '400',
    wordWrap: 'break-word',
  },
  button: {
    width: 72,
    height: 33,
    paddingLeft: 19,
    paddingRight: 19,
    paddingTop: 6,
    paddingBottom: 6,
    backgroundColor: '#005792',
    borderRadius: 5,
    justifyContent: 'center',
    alignItems: 'center',
    display: 'flex',
    right:40,
  },
  buttonText: {
    color: 'white',
    fontSize: 15,
    fontFamily: 'Unica One',
    fontWeight: '400',
    wordWrap: 'break-word',
  },
  status: {
    left: 10,
    alignSelf: 'stretch',
    color: '#A7989E',
    fontSize: 16,
    fontFamily: 'Unica One',
    fontWeight: '400',
    wordWrap: 'break-word',
    top: 130,
    marginHorizontal: 10, // เพิ่ม margin horizontal สำหรับช่องว่าง
    paddingVertical: 10, // เพิ่มการ padding เพื่อให้สะดวกขึ้นในการพิมพ์
  },
  addPostContainer: {
    alignItems: 'center',
    display: 'flex',
    flexDirection: 'row',  // เพิ่มการแสดงผลในแถวเดียวกัน
    alignItems: 'center', // จัดให้ไอคอนและข้อความอยู่ตรงกลาง
    right:15,
    top: 780,
  },
  addPostText: {
    textAlign: 'center',
    color: '#807477',
    fontSize: 16,
    fontFamily: 'Unica One',
    fontWeight: '400',
    wordWrap: 'break-word',
    marginRight: 10, // เพิ่มช่องว่างระหว่างข้อความและไอคอน
  },
  icon: {
    width: 40, // ขนาดของไอคอน
    height: 41, // ขนาดของไอคอน
  },
  selectedImage: {
    width: 200,
    height: 200,
    marginTop: 10,
  },
  
});

export default styles;
