import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'flex-start',
    alignItems: 'stretch',
    padding: 16,
    backgroundColor: '#F5F5F5', // เพิ่มพื้นหลังให้ดูเหมือนแชท
  },
  messageContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-start', // เริ่มจากฝั่งซ้าย
    alignItems: 'center',
    gap: 8,
    marginBottom: 20,
    paddingHorizontal: 16,
    top:150,
    left:-15,
  },
  messageContainerRight: {
    flexDirection: 'row',
    justifyContent: 'flex-end', // เริ่มจากฝั่งขวา
    alignItems: 'center',
    gap: 8,
    marginBottom: 20,
    paddingHorizontal: 16,
    top:170,
    right:-15,
  },
  profileImage: {
    width: 45,
    height: 45,
    borderRadius: 9999, // ทำให้เป็นวงกลม
    backgroundColor: '#EDD6A1',
  },
  messageBox: {
    maxWidth: '70%', // จำกัดความกว้างของข้อความ
    minWidth: 150, // กำหนดขนาดขั้นต่ำ
    height: 46,
    paddingLeft: 15,
    paddingRight: 15,
    paddingTop: 13,
    paddingBottom: 13,
    backgroundColor: '#D9D9D9',
    borderRadius: 17,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 10,
  },
  messageText: {
    color: 'black',
    fontSize: 16,
    fontFamily: 'Unica One',
    fontWeight: '400',
    wordWrap: 'break-word',
  },
  timestamp: {
    color: 'rgba(0, 0, 0, 0.20)',
    fontSize: 12,
    fontFamily: 'Unica One',
    fontWeight: '400',
    wordWrap: 'break-word',
    top:15,
  },
  readText: {
    color: 'rgba(0, 0, 0, 0.20)',
    fontSize: 12,
    fontFamily: 'Unica One',
    fontWeight: '400',
    wordWrap: 'break-word',
    top:15,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 10,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E0E0E0',
    position: 'absolute', // ให้ช่องพิมพ์อยู่ที่ด้านล่าง
    bottom: 0, // กำหนดให้มันอยู่ที่ด้านล่าง
    width: 450,
    gap: 10,
  },
  inputBox: {
    flex: 1,
    height: 45,
    borderRadius: 25,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    paddingLeft: 16,
    paddingRight: 16,
    backgroundColor: '#F5F5F5',
  },
  sendButton: {
    backgroundColor: '#4C9BF3',
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sendText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default styles;
