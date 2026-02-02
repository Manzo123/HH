import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

const BottomNav = () => {
  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.lockButton}
        accessibilityRole="button"
        accessibilityLabel="Lock and save entry"
      >
        <Text style={styles.lockButtonText}>Lock & Save Entry</Text>
      </TouchableOpacity>
      <View style={styles.navBar} accessibilityRole="tablist">
        <TouchableOpacity
          style={styles.navItem}
          accessibilityRole="button"
          accessibilityLabel="Go to Home"
        >
          <Text style={styles.navText}>HOME</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.navItem}
          accessibilityRole="button"
          accessibilityLabel="View History"
        >
          <Text style={styles.navText}>HISTORY</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.navItem}
          accessibilityRole="button"
          accessibilityLabel="Compare data"
        >
          <Text style={styles.navText}>COMPARE</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.navItem}
          accessibilityRole="button"
          accessibilityLabel="View Reports"
        >
          <Text style={styles.navText}>REPORTS</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#1a1a1a',
  },
  lockButton: {
    backgroundColor: '#00e096',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 20,
  },
  lockButtonText: {
    color: 'black',
    fontSize: 16,
    fontWeight: 'bold',
  },
  navBar: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  navItem: {
    alignItems: 'center',
  },
  navText: {
    color: '#00e096',
    fontSize: 12,
  },
});

export default BottomNav;
