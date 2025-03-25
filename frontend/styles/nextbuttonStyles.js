import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
    button_container: {
        position:'relative',
        width: 100,
        height: 40,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#005792',
        borderRadius: 10
    },
    button_text: {
        color: '#FAF9F6',
        fontWeight:'bold',
        fontSize: 15
    },
    disabledButton: {
        backgroundColor: '#c9c9c9', // ปุ่มสีเทา เมื่อ memory ไม่มีค่า
    },
    disabledButtonText: {
        color: '#808080', // สีเทาอ่อนสำหรับปุ่มที่ถูกปิดใช้งาน
    }

});

export default styles;