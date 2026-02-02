import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const DailyGoal = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>DAILY GOAL</Text>
      <Text style={styles.pillars}>Pillars Completed</Text>
      <View
        style={styles.progressBarBackground}
        accessibilityRole="progressbar"
        accessibilityLabel="Pillars completion progress"
        accessibilityValue={{ min: 0, max: 4, now: 2, text: "2 of 4 pillars completed" }}
      >
        <View style={styles.progressBarFill} />
      </View>
      <Text style={styles.progressText}>2/4</Text>
      <Text style={styles.quote}>&quot;Small steps every day lead to big changes.&quot;</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#2a2a2a',
    borderRadius: 10,
    margin: 20,
  },
  title: {
    color: 'gray',
    fontSize: 12,
  },
  pillars: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  progressBarBackground: {
    height: 10,
    backgroundColor: '#4a4a4a',
    borderRadius: 5,
    marginBottom: 5,
  },
  progressBarFill: {
    height: 10,
    width: '50%',
    backgroundColor: '#00e096',
    borderRadius: 5,
  },
  progressText: {
    color: '#00e096',
    alignSelf: 'flex-end',
  },
  quote: {
    color: 'gray',
    fontSize: 12,
    marginTop: 10,
  },
});

export default DailyGoal;
