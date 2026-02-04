import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

const BottomNav = () => {
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={[styles.lockButton, saved && styles.savedButton]}
        onPress={handleSave}
        disabled={saved}
        accessibilityRole="button"
        accessibilityLabel={saved ? "Entry saved" : "Lock and save entry"}
      >
        <Text style={styles.lockButtonText}>
          {saved ? '✓ Saved' : 'Lock & Save Entry'}
        </Text>
      </TouchableOpacity>
      <View style={styles.navBar}>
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
  savedButton: {
    backgroundColor: '#00a870',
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
