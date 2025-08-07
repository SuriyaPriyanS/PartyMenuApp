import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import AppNavigator from './src/navigation/AppNavigator';
import { Platform } from 'react-native';
import { enableScreens } from 'react-native-screens';

if (Platform.OS !== 'web') {
  enableScreens();
}

const App = () => {
  return (
    <NavigationContainer>
      <AppNavigator />
    </NavigationContainer>
  );
};

export default App;
