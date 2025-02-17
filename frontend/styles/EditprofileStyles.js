import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'flex-start',
    alignItems: 'center',
  },
  text: {
    fontSize: 16,
    fontWeight: '400',
    color: '#98B9ED',
    textAlign: 'center',
  },
  box: {
    width: 382,
    height: 243,
    top: 250,
    backgroundColor: '#FFF6F6',
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.25,
    shadowRadius: 10,
    elevation: 5,
    justifyContent: 'flex-end',
    paddingBottom: 70,
    alignItems: 'center',
    top : '215',
  },
  boxProfile: {
    width: 382,
    height: 243,
    top: 250,
    backgroundColor: '#FFF6F6',
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.25,
    shadowRadius: 10,
    elevation: 5,
    justifyContent: 'center', // จัดการแนวตั้งให้ตรงกลาง
    alignItems: 'center', // จัดการแนวนอนให้ตรงกลาง
    paddingBottom: 20, // ปรับให้พอดี
    top: 215,
  },
  profileImageContainer: {
    position: 'absolute',
    top: -70,
    backgroundColor: '#fff',
    borderRadius: 100,
    padding: 5,
    borderWidth: 3,
    borderColor: '#E93B81',
  },
  profileImage: {
    width: 125,
    height: 125,
    borderRadius: 100,
  },
  /** 🔹 แก้ไขตรงนี้ให้ช่องกรอกอยู่ชิด label **/
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
    gap: 5,
    alignSelf: 'flex-start',  // ชิดซ้าย
    paddingLeft: 25,
    top : 60,
  },
  label: {
    color: '#98B9ED',
    fontSize: 18,
    fontFamily: 'Unica One',
    fontWeight: '400',
  },
  input: {
    height: 33,
    backgroundColor: '#E9F1FF',
    borderRadius: 10,
    paddingLeft: 13,
    fontSize: 12,
    color: '#A7989E',
    fontFamily: 'Unica One',
    fontWeight: '400',
    gap : 0 ,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '95%',
    marginTop: 20,
    top: 215,
  },
  button: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
    marginHorizontal: 10,
  },
  primaryButton: {
    backgroundColor: '#005792',
  },
  primaryButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  secondaryButton: {
    backgroundColor: '#C0C0C0',
  },
  secondaryButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  editIconContainer: {
    position: 'absolute',
    top: 5,  // เพิ่มค่าของ top เพื่อให้ปุ่มขยับลงมา
    right: 5,
  },
  editIcon: {
    width: 25,
    height: 25,
  },
  buttonlogin: {
    width: 357,
    height: 48,
    paddingVertical: 6,
    paddingHorizontal: 29,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
    marginVertical: 10,
    top : 170,
  },
  textlogin: {
    fontSize: 20,
    fontFamily: 'Unica One',
    fontWeight: '400',
  },
  editimageIconContainer: {
    position: 'absolute',
    bottom: 5,  // ปรับให้อยู่มุมขวาล่าง
    right: 5,   // ปรับให้ชิดขอบขวา
    backgroundColor: '#fff',
    borderRadius: 15,
    padding: 3, 
    elevation: 3, // เพิ่มเงาให้ดูโดดเด่นขึ้น
  },
  editimageIcon: {
    width: 25,  // ปรับขนาดไอคอน
    height: 25,
    borderRadius: 15, // ทำให้เป็นวงกลม
  },
  ProfileText: {
    fontSize: 18, // ขนาดตัวอักษร
    marginVertical: 5, // ระยะห่างระหว่างบรรทัด
    textAlign: 'center', // จัดแนวตัวอักษรให้ตรงกลาง
    right:10,
  },

});

export default styles;
