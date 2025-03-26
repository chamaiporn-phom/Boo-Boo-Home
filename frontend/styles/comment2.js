import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  blogContainer: {
    width: '100%',
    height: 115,
    backgroundColor: 'rgba(245, 171, 201, 0.15)',
    borderBottomWidth: 1,
    borderBottomColor: '#A7989E',
    top: 120,
  },
  profileContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 10,
    paddingTop: 10,
  },
  profileImage: {
    width: 50,
    height: 50,
    borderRadius: 25,
  },
  username: {
    color: '#807477',
    fontSize: 22,
    fontFamily: 'Unica One',
    fontWeight: '400',
    marginLeft: 16,
  },
  postText: {
    marginLeft: 94,
    color: '#807477',
    fontSize: 16,
    fontFamily: 'Unica One',
  },
});

export default styles;