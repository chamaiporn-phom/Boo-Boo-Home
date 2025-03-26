import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  blogContainer: {
    width: '100%',
    height: 110,
    backgroundColor: 'rgba(182, 201, 240, 0.15)',
    borderBottomWidth: 1,
    borderBottomColor: '#A7989E',
    top: 120,
    marginBottom: 1,
  },
  profileContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 15,
    paddingTop: 30,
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
    marginLeft: 15,
    top: -15,
  },
  dotSeparator: {
    fontSize: 20,
    color: '#807477', 
    marginHorizontal: 5, 
  },
  timeText: {
    fontSize: 16,
    color: '#807477',
  },
  postText: {
    marginLeft: 95,
    color: '#807477',
    fontSize: 16,
    fontFamily: 'Unica One',
    top: -21,
  },
});

export default styles;
