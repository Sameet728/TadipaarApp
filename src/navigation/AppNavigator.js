import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// ✅ Screens
import LoginScreen from '../screens/LoginScreen';
import SplashScreen from '../screens/SplashScreen';
import CheckInScreen from '../screens/CheckInScreen';
import CriminalTabs from './CriminalTabs';

const Stack = createNativeStackNavigator();

const AppNavigator = () => {
  console.log('Navigator loaded');

  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Splash"
        screenOptions={{ headerShown: false }}
      >
        {/* 🔐 Auth flow */}
        <Stack.Screen name="Splash" component={SplashScreen} />
        <Stack.Screen name="Login" component={LoginScreen} />

        {/* 📱 Main app */}
        <Stack.Screen name="MainApp" component={CriminalTabs} />

        {/* 📸 Check-in (if used separately) */}
        <Stack.Screen name="CheckIn" component={CheckInScreen} />

        
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;