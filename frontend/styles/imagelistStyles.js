import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({

    list_box: {
        width: 100,
        height: 100,
        justifyContent:'center',
        margin: 5,
        backgroundColor:'#FAE5EA',
        borderRadius: 5
    },

    selected_box: {
        backgroundColor:'#B8DFF8',
        borderRadius: 5
    },

    image_style:{
        width: 50,   
        height: 50,  
        resizeMode: 'contain',
        alignSelf:'center',
    }

});
  
export default styles;