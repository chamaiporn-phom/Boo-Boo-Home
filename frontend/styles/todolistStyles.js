import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({

    list_box: {
        width: 380,
        height: 40,
        alignSelf:'center',
        alignItems:'center',
        justifyContent:'flex-start',
        flexDirection:'row',
        marginVertical: 5,
        backgroundColor:'#FAE5EA',
        borderRadius: 5
    },

    time_box: {
        width: 170,
        height: 40,
        alignSelf:'center',
        justifyContent:'center',
        marginTop: 10,
        marginHorizontal:10,
        borderRadius:5
    },

    list_text: {
        fontSize:15,
        marginLeft:10,
        color: '#005792',
    },

    selected_box: {
        backgroundColor:'#B8DFF8',
        borderRadius: 5
    },

    selected_text: {
        fontWeight:'bold',
        color: '#005792'
    },

    taxi_box: {
        width: 140,
    },

    checkboxStyle: {
        width: 20,
        height: 20,
        marginLeft: 15,
        alignSelf:'center',
        justifyContent:'center',
        backgroundColor: "white",
        borderRadius: 3,
    },

    selected_Checkbox: {
        backgroundColor: '#F875AA',
    },


});
  
export default styles;