import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  blogContainer: {
    width: '100%',
    height: 102,
    backgroundColor: 'rgba(245, 171, 201, 0.15)',
    borderBottomWidth: 1,
    borderBottomColor: '#A7989E',
    marginTop: 10,
    top: 130,
  },
  profileContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
  },
  profileImage: {
    width: 50,
    height: 50,
    borderRadius: 25,
  },
  username: {
    color: '#807477',
    fontSize: 20,
    fontFamily: 'Unica One',
    fontWeight: '400',
    marginLeft: 16,
  },
  postText: {
    marginLeft: 94,
    marginTop: 5,
    color: '#807477',
    fontSize: 12,
    fontFamily: 'Unica One',
    fontWeight: '400',
  },
});

export default styles;
