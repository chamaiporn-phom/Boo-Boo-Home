import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  headerContainer: {
    position: 'absolute',
    height:100,
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#B8DFF8',
    paddingVertical: 0,
    elevation: 5,
    paddingTop: 35,
    padding:15,
    left: 0,
    top: 0,
    right: 0,
    zIndex:2,
  },
  banner: {
    top:30,
    width: 'auto',
    height:50,
    backgroundColor:"#F875AA",
    alignSelf:"center",
    alignItems:"center",
    justifyContent: "center",
    elevation: 5,
    position: 'relative',
    borderRadius:10,
    paddingLeft:29,
    paddingRight:29,
    paddingTop:6,
    paddingBottom:6
  },

  iconContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconImage: {
    width: 40,
    height: 40,
    resizeMode: 'contain',
  },

  iconImage_logo: {
    width: 50,
    height: 50,
    resizeMode: 'contain',
  },

  text: {
    color: '#FAF9F6', 
    fontSize: 20,
    fontWeight: 'bold',
  },
});

export default styles;
