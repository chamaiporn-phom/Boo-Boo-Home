import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'flex-start', // ชิดด้านบน
    alignItems: 'center',          // จัดกลางในแนวนอน
    height:10,
  },
  scrollContainer: {
    justifyContent: 'center',  // Center content vertically inside ScrollView (optional)
    top: 180,
    width:420,
    backgroundColor: '#d0eded',
    borderWidth: 2,            // ขนาดกรอบ
    borderColor: 'blue',       // กำหนดสีฟ้าสำหรับกรอบ
    padding: 10,               // เพิ่มพื้นที่ภายในกรอบ
    borderRadius: 8,           // เพิ่มความมนให้กับมุมกรอบ
  },
  userImage: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 10,
  },
  notificationText: {
    flex: 1,
  },
  message: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  timestamp: {
    fontSize: 12,
    color: '#888',
  },
  noNotifications: {
    fontSize: 16,
    textAlign: 'center',
    marginTop: 20,
    color: '#888',
  },
});

export default styles;
