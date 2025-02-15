import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'flex-start',
    alignItems: 'center',
    paddingTop: 140,
  },
  boxContainer: {
    height: 110.12, // ความสูง
    flexDirection: 'row', // จัดเรียงข้อความและรูปภาพในแนวนอน
    alignItems: 'center', // จัดตำแหน่งให้อยู่กึ่งกลางแนวตั้ง
    borderBottomWidth: 1, // ความหนาของขอบล่าง
    borderBottomColor: '#A7989E',
    width: '100%', // ให้ขนาดกล่องเต็มความกว้างของหน้าจอ
    paddingHorizontal: 15, // เว้นระยะทางซ้ายขวาของกล่อง
  },
  imageContainer: {
    marginRight: 10,  // ระยะห่างระหว่างรูปภาพและข้อความ
  },
  profileImage: {
    width: 95,
    height: 95,
    borderRadius: 47.5, // กรอบวงกลม
  },
  textContainer: {
    flex: 1,  // ให้ข้อความใช้พื้นที่ที่เหลือ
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
    justifyContent: 'center',  // จัดให้อยู่กลางแนวตั้ง
    alignItems: 'center',      // จัดให้อยู่กลางแนวนอน
    elevation: 4,  // เงาสำหรับ Android
    shadowColor: '#000', // เงาสำหรับ iOS
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.5,
    position: 'relative',
    marginTop: 10, // ขยับการ์ดไปด้านบนเล็กน้อย
  },
  cardTitle: {
    position: 'absolute',  // ใช้ position absolute
    top: 10,  // ระยะห่างจากขอบบน
    left: 20, // ระยะห่างจากขอบซ้าย
    fontSize: 15,
    color: '#005792',
    fontFamily: 'Unica One',
    fontWeight: '400',
    wordWrap: 'break-word',  // หักคำเมื่อข้อความยาวเกินไป
  },
  cardImage: {
    width: 95,
    height: 95,
    top : -55 ,
  },
  cardName: {
    fontSize: 20,  // ขนาดตัวอักษรของชื่อ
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
    top : -30  // เว้นระยะห่างจากชื่อ
  },
  cardTaxi: {
    width: '100%',
    textAlign: 'center',
    color: '#005792',
    fontSize: 15,
    fontFamily: 'Unica One',
    fontWeight: '400',
    top : -15  // เว้นระยะห่างจากชื่อ
  },
  infoContainer: {
    flexDirection: 'row',  // จัดให้ไอคอน + ข้อความอยู่ในแถวเดียวกัน
    justifyContent: 'center', // จัดให้อยู่ตรงกลาง
    alignItems: 'center', // จัดให้อยู่ตรงกลางแนวตั้ง// เพิ่มระยะห่างจากข้อความด้านบน
    gap: 70, // ระยะห่างระหว่างกล่องของปฏิทินและนาฬิกา
    top : 10,
  },
  
  infoItem: {
    alignItems: 'center', // จัดให้ไอคอนและข้อความอยู่กึ่งกลางแนวตั้ง
  },
  
  cardIcon: {
    width: 50, 
    height: 50,
    marginBottom: 5, // ระยะห่างระหว่างไอคอนกับข้อความ
  },
  
  cardText: {
    color: '#005792',
    fontSize: 15,
    fontFamily: 'Unica One',
    fontWeight: '400',
    textAlign: 'center', // จัดให้อยู่ตรงกลาง
  },

  priceRow: {
    flexDirection: 'row', 
    alignItems: 'center', 
    justifyContent: 'center',
    top: 50, // ให้ห่างจากวันเวลา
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
    top: 55, // ให้ห่างจากราคาทั้งหมด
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
  
});

export default styles;
