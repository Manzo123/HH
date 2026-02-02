import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const DailyEntry = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Daily Entry</Text>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>For Myself</Text>
        <View style={styles.card}>
          <Text style={styles.bullet}>• Meditated for 10 minutes</Text>
          <Text style={styles.bullet}>• Read 20 pages of my book</Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>For My Family</Text>
        <View style={styles.card}>
          <Text style={styles.bullet}>• Called my parents</Text>
          <Text style={styles.bullet}>• Helped with the dishes</Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>For My Community</Text>
        <View style={styles.card}>
          <Text style={styles.placeholder}>• What did you do for others today?</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
  },
  title: {
    color: 'white',
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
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
  bullet: {
    color: 'white',
    fontSize: 16,
    marginBottom: 5,
  },
  placeholder: {
    color: 'gray',
    fontSize: 16,
  },
});

export default DailyEntry;
