import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({

    container: {
        flex: 1,
        justifyContent: 'flex-start'
    },

    box:{
        width: 400,
        height: 600,
        alignSelf: 'center',
        marginTop: 60,
        borderRadius: 10
    },

    box_header: {
        fontSize: 18,
        fontWeight: 'bold',
        marginTop: 10,
        marginLeft: 10,
        color: '#005792'
    },

    box_info: {
        marginTop: 10,
    },

    button_box: {
        alignSelf: 'center',
        ustifyContent: 'center',
        alignItems: 'center',
        marginTop: 60,
    },

    button_container: {
        marginTop: 10,
        justifyContent:'space-between',
        flexDirection:'row',
        marginHorizontal:35
    },

    box_reservation: {
        marginTop:10,
        justifyContent:'space-around',
        alignItems: 'center',
        flexDirection:'row',
        flexWrap:'wrap',
        alignItems:'center'
    },
    box_reservation_detail:{
        width: 380,
        height: 40,
        alignSelf:'center',
        justifyContent:'flex-start',
        flexDirection:'row',
        backgroundColor:'#FAE5EA',
        borderRadius: 5
    },

    box_text:{
        fontSize:18,
        fontWeight:'bold',
        color: '#F875AA',
    }
});
  
export default styles;
