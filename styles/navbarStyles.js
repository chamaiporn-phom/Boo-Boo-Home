import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  navbarContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: '#98B9ED',
    paddingVertical: 10,
    boxShadow: '0px -2px 4px rgba(0, 0, 0, 0.25)',
    position: 'absolute',
    left: 0,
    bottom: 0,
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
});

export default styles;
