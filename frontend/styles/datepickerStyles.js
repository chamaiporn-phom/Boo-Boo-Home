import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({

    listcontainer: {
        width: 295,
        height: 25,
        alignSelf:'center',
        justifyContent:'center',
        marginTop: 10,
        backgroundColor:'#E9F1FF',
        borderRadius:'5'
    },

    list_text: {
        alignSelf:'center',
        fontSize:15,
        marginLeft:10,
        color: '#005792'
    },

    selected_box: {
        backgroundColor:'#005792',
        borderRadius:'5'
    },

    selected_text: {
        color: '#E9F1FF'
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
