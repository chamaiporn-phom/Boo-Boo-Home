import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({

    container: {
        flex: 1,
        justifyContent: 'flex-start'
    },

    box:{
        width: 380,
        height: 320,
        alignSelf: 'center',
        marginTop: 60,
        backgroundColor: "#FFF6F6",
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.25,
        shadowRadius: 8,
        elevation: 5,
        borderRadius: 10
    },

    box_header: {
        fontSize: 18,
        fontWeight: 'bold',
        marginTop: 10,
        marginLeft: 10,
        color: '#005792'
    },

    size_box: {
        width: 230,
        height: 25,
        alignSelf: 'center',
        ustifyContent: 'center',
        alignItems: 'center',
        marginTop: 45,
        backgroundColor: '#E9F1FF', 
    },

    size_info: {
        fontWeight:'medium',
        color: '#005792'
    },

    button_container: {
        marginTop: 10,
        justifyContent:'space-between',
        flexDirection:'row',
        marginHorizontal:35
    },
    reservationResult: {
        marginTop:10,
        justifyContent:'center',
        flexDirection:'row',
        flexWrap:'wrap',
        alignItems:'center'
    },
    reservationDetail:{
        alignItems:'center',
        marginTop:20,
        marginHorizontal:20
    }

});
  
export default styles;
