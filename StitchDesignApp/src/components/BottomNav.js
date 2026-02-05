import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import * as Haptics from 'expo-haptics';

const BottomNav = () => {
  const handleLockPress = () => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.lockButton}
        onPress={handleLockPress}
        accessibilityLabel="Lock and save daily entry"
        accessibilityRole="button"
      >
        <Text style={styles.lockButtonText}>Lock & Save Entry</Text>
      </TouchableOpacity>
      <View style={styles.navBar} accessibilityRole="tablist">
        <View style={styles.navItem}>
          <Text style={styles.navText}>HOME</Text>
        </View>
        <View style={styles.navItem}>
          <Text style={styles.navText}>HISTORY</Text>
        </View>
        <View style={styles.navItem}>
          <Text style={styles.navText}>COMPARE</Text>
        </View>
        <View style={styles.navItem}>
          <Text style={styles.navText}>REPORTS</Text>
        </View>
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
