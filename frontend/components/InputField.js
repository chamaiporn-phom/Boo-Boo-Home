import React from 'react';
import { View, TextInput, StyleSheet } from 'react-native';
import Svg, { Path } from 'react-native-svg';

const InputField = ({ placeholder }) => {
  return (
    <View style={styles.inputContainer}>
      <Svg width="24" height="25" viewBox="0 0 24 25" fill="none">
        <Path
          d="M22 6.34C22 5.24 21.1 4.34 20 4.34H4C2.9 4.34 2 5.24 2 6.34V18.34C2 19.44 2.9 20.34 4 20.34H20C21.1 20.34 22 19.44 22 18.34V6.34ZM20 6.34L12 11.34L4 6.34H20ZM20 18.34H4V8.34L12 13.34L20 8.34V18.34Z"
          fill="#A7989E"
          fillOpacity="0.55"
        />
      </Svg>
      <TextInput
        style={styles.input}
        placeholder={placeholder}
        placeholderTextColor="rgba(167, 152, 158, 0.55)"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    width: 300,
    height: 45,
    paddingHorizontal: 15,
    backgroundColor: 'white',
    borderRadius: 5,
    borderWidth: 1,
    borderColor: '#B6C9F0',
    marginBottom: 10,
  },
  input: {
    flex: 1,
    fontSize: 15,
    fontFamily: 'Unica One',
    fontWeight: '400',
    color: '#000',
  },
});

export default InputField;
