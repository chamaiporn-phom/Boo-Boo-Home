import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({

  dropdown: {
    width: 230,
    height: 10,
    marginTop:10,
    alignSelf: 'center',
    backgroundColor: "#FAE5EA",
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 5,
    borderRadius: 5,
    borderWidth: 0,
  },

  textStyle: {
    fontSize: 15,
    fontWeight: 'medium',
    color: "#005792"
  },

  arrowIconStyle: {
    width: 15,
    height: 15,
  },

  dropDownContainer: {
    alignSelf: 'center',
    width: 230,
    maxHeight:150,
    backgroundColor: "#DFECFF", // สีเดียวกับกล่องข้อความ
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 5,
    borderRadius: 5,
    borderWidth: 0,
  }
});

export default styles;
