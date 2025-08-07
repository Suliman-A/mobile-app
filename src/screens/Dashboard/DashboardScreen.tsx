import { StyleSheet, Text } from 'react-native';

import { Screen } from '@/components/atoms';

const DashboardScreen = () => {
  return (
    <Screen preset="scroll" contentContainerStyle={styles.container}>
      <Text>Open up App.tsx to start working on your app!</Text>
    </Screen>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 16,
  },
});

export default DashboardScreen;
