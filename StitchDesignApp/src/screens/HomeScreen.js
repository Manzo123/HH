import React from 'react';
import { View, ScrollView, StyleSheet } from 'react-native';
import Header from '../components/Header';
import DailyGoal from '../components/DailyGoal';
import DailyEntry from '../components/DailyEntry';
import PlanForTomorrow from '../components/PlanForTomorrow';
import BottomNav from '../components/BottomNav';

const HomeScreen = () => {
  return (
    <View style={styles.container}>
      <Header />
      <ScrollView>
        <DailyGoal />
        <DailyEntry />
        <PlanForTomorrow />
      </ScrollView>
      <BottomNav />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a1a',
  },
});

export default HomeScreen;
