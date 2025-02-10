import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  navbarContainer: {
    height:100,
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#B8DFF8',
    paddingVertical: 0,
    elevation: 5,
    position: 'absolute',
    paddingTop: 35,
    padding:15,
    left: 0,
    top: 0,
    right: 0,
  },
  iconContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconImage: {
    width: 45,
    height: 45,
    resizeMode: 'contain',
  },

  iconImage_logo: {
    width: 60,
    height: 60,
    resizeMode: 'contain',
  },
});

export default styles;
