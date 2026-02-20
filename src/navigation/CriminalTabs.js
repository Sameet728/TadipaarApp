import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/Ionicons';
import HistoryScreen from '../screens/HistoryScreen';
import RestrictedScreen from '../screens/RestrictedScreen';
import ProfileScreen from '../screens/ProfileScreen';
             

import CriminalHome from '../screens/CriminalHome';
import CheckInScreen from '../screens/CheckInScreen';

// temporary placeholders (we upgrade later)
import { View, Text } from 'react-native';
import Colors from '../constants/colors';







const Tab = createBottomTabNavigator();

const CriminalTabs = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: Colors.primary,
        tabBarInactiveTintColor: '#777',
        tabBarStyle: { height: 60 },

        tabBarIcon: ({ color, size }) => {
          let iconName;

          if (route.name === 'Home') iconName = 'home';
          else if (route.name === 'CheckIn') iconName = 'camera';
          else if (route.name === 'History') iconName = 'time';
          else if (route.name === 'Restricted') iconName = 'warning';
          else if (route.name === 'Profile') iconName = 'person';

          return <Icon name={iconName} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Home" component={CriminalHome} />
      <Tab.Screen name="CheckIn" component={CheckInScreen} />
      <Tab.Screen name="History" component={HistoryScreen} />
      <Tab.Screen name="Restricted" component={RestrictedScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
};

export default CriminalTabs;

const styles = {
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
};
