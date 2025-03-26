import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingTop: 20,
    gap : 10,
  },  
  text: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  blogContainer: {
    width: '100%',
    height: 102,
    position: 'relative',
    backgroundColor: 'rgba(245, 171, 201, 0.15)',
    borderBottomWidth: 1,
    borderBottomColor: '#A7989E',
    top : 110,
  },
  backgroundBox: {
    width: '100%',
    height: '100%',
    position: 'absolute',
  },
  profileContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    position: 'absolute',
    left: 15,
    top: 10,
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
    top: -15,
  },
  postText: {
    position: 'absolute',
    left: 94,
    top: 38,
    color: '#807477',
    fontSize: 16,
    fontFamily: 'Unica One',
    fontWeight: '400',
  },
  reactionContainer: {
    flexDirection: 'row',
    position: 'absolute',
    left: 94,
    top: 70,
  },
  reactionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 16,
  },
  reactionText: {
    color: '#807477',
    fontSize: 12,
    fontFamily: 'Unica One',
    fontWeight: '400',
    marginLeft: 5,
  },
  reactionIcon: {
    width: 24,  
    height: 24,
    marginRight: 5,  
  },  
  reactionIcon: {
    width: 20,   
    height: 20,
    marginRight: 5,  
  },
  postInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F2F1EE',
    width: '100%',
    height: 62,
    borderBottomWidth: 1,
    borderBottomColor: '#A7989E',
    paddingHorizontal: 16,
    marginBottom: 10,
    top : 120,
  },
  profileImage: {
    width: 50,
    height: 50,
    borderRadius: 25,
  },
  textInputWrapper: {
    flex: 1,
    backgroundColor: '#D9D9D9',
    borderRadius: 20,
    paddingVertical: 8,
    paddingHorizontal: 16,
    marginLeft: 16,
  },
  placeholderText: {
    color: '#7D7276',
    fontSize: 14,
    fontFamily: 'Unica One',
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
});

export default styles;
