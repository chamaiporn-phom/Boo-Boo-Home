import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';

export default function App() {
  return (
    <View
      style={{
        flex : 1,
        justifyContent : 'center',
        alignItems : 'center',
      }}
    >
      <Text style={{fontSize : 40, fontWeight : 'bold'}}> BOO BOO HOME! </Text>

    </View>
  );
}