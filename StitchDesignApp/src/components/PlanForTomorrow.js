import React from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';

const PlanForTomorrow = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Plan for Tomorrow</Text>
      <View style={styles.card}>
        <TextInput
          style={styles.input}
          placeholder="• List 3 goals for tomorrow..."
          placeholderTextColor="gray"
          accessibilityLabel="Goals for tomorrow"
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  title: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  card: {
    backgroundColor: '#2a2a2a',
    borderRadius: 10,
    padding: 15,
  },
  input: {
    color: 'white',
    fontSize: 16,
  },
});

export default PlanForTomorrow;
