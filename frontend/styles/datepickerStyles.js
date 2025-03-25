import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({

    listcontainer: {
        width: 380,
        height: 40,
        alignSelf:'center',
        justifyContent:'center',
        marginTop: 10,
        backgroundColor:'#FAE5EA',
        borderRadius:5
    },

    list_text: {
        alignSelf:'center',
        fontSize:15,
        marginLeft:10,
        color: '#005792'
    },

    selected_box: {
        backgroundColor:'#B8DFF8',
        borderRadius:5
    },

    selected_text: {
        fontWeight:'bold',
        color: '#005792'
    },

    taxi_box: {
        width: 140,
    },

    modalBackground: {
        flex: 1,
        backgroundColor: "rgba(0, 0, 0, 0.2)", // พื้นหลังสีน้ำเงินเข้ม
        justifyContent: "center",
        alignItems: "center",
    },

    modalContainer: {
        width: 320,
        paddingBottom:20,
        backgroundColor: "#005792",
        borderRadius: 10,
        alignItems: "flex-end",
    },

    backButton: {
        color: "#FFFFFF",
        marginRight:10
    },

});
  
export default styles;