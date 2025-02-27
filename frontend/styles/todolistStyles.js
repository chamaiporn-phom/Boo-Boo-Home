import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({

    list_box: {
        width: 295,
        height: 25,
        alignSelf:'center',
        justifyContent:'center',
        marginVertical: 5,
        backgroundColor:'#E9F1FF',
        borderRadius:'5'
    },

    time_box: {
        width: 100,
        height: 25,
        alignSelf:'center',
        justifyContent:'center',
        marginTop: 10,
        marginHorizontal:10,
        borderRadius:'5'
    },

    list_text: {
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


});
  
export default styles;
