import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function App() {

  const [age,SetAge] = useState<string>("")
  const ageAsNumber: number = (Number(age))
  const lower: number = age && ageAsNumber ? (220-ageAsNumber) * 0.65 : 0
  const upper: number = age && ageAsNumber ? (220-ageAsNumber) * 0.85 : 0

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Heart Rate Limits Calculator</Text>
      <Text style={styles.text}>Enter your age:</Text>
      <TextInput 
        style={styles.input}
        keyboardType="number-pad"
        value={age}
        onChangeText={SetAge}
        placeholder="Age"
      />
      <Text style={styles.text}>Lower limit: {lower.toFixed(2)} bpm</Text>
      <Text style={styles.text}>Upper limit: {upper.toFixed(2)} bpm</Text>
      <StatusBar style="auto"></StatusBar>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#fff",
    justifyContent: "center",
    paddingHorizontal: 20
  },
  input: {
    borderWidth: 1,
    borderColor: "#111",
    borderRadius: 4,
    paddingLeft: 5,
    marginBottom: 15,
    width: "25%",
    fontWeight: "bold"
  },
  title: {
    fontSize: 24,
    paddingLeft: 5,
    paddingBottom: 10,
    fontWeight: "bold",
    color: "#111"
  },
  text: {
    paddingLeft: 5,
    paddingTop: 5,
    paddingBottom: 5
    
  }
});

