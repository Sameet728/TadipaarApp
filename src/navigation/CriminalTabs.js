import React, { useEffect, useRef } from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import {
  StyleSheet,
  Platform,
  TouchableOpacity,
  View,
  Animated,
  Image,
} from 'react-native';
import Colors from '../constants/colors';

import HistoryScreen from '../screens/HistoryScreen';
import RestrictedScreen from '../screens/RestrictedScreen';
import ProfileScreen from '../screens/ProfileScreen';
import CriminalHome from '../screens/CriminalHome';
import CheckInScreen from '../screens/CheckInScreen';

const Tab = createBottomTabNavigator();

/* 🔥 CENTER FAB WITH PULSE */
const CheckInButton = ({ onPress }) => {
  const scaleAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(scaleAnim, {
          toValue: 1.08,
          duration: 900,
          useNativeDriver: true,
        }),
        Animated.timing(scaleAnim, {
          toValue: 1,
          duration: 900,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);

  return (
    <TouchableOpacity
      activeOpacity={0.9}
      style={styles.fabContainer}
      onPress={onPress}
    >
      <Animated.View
        style={[styles.fab, { transform: [{ scale: scaleAnim }] }]}
      >
        <Image
          source={require('../assets/tab/camera.png')}
          style={styles.fabIcon}
        />
      </Animated.View>
    </TouchableOpacity>
  );
};

/* 🎯 TAB ICON COMPONENT */
const TabIcon = ({ source, focused }) => {
  return (
    <Image
      source={source}
      style={[
        styles.icon,
        {
          tintColor: focused ? Colors.primary : '#94a3b8',
        },
      ]}
    />
  );
};

const CriminalTabs = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarStyle: styles.tabBar,
        tabBarLabelStyle: styles.label,

        tabBarIcon: ({ focused }) => {
          if (route.name === 'Home')
            return (
              <TabIcon
                source={require('../assets/tab/home.png')}
                focused={focused}
              />
            );

          if (route.name === 'History')
            return (
              <TabIcon
                source={require('../assets/tab/time.png')}
                focused={focused}
              />
            );

          if (route.name === 'Restricted')
            return (
              <TabIcon
                source={require('../assets/tab/alert.png')}
                focused={focused}
              />
            );

          if (route.name === 'Profile')
            return (
              <TabIcon
                source={require('../assets/tab/person.png')}
                focused={focused}
              />
            );

          return null; // CheckIn handled by FAB
        },
      })}
    >
      <Tab.Screen name="Home" component={CriminalHome} />
      <Tab.Screen name="Restricted" component={RestrictedScreen} />



      {/* 🔥 CENTER CAMERA */}
      <Tab.Screen
        name="CheckIn"
        component={CheckInScreen}
        options={{
          tabBarButton: (props) => (
            <CheckInButton {...props} />
          ),
          tabBarLabel: () => null,
        }}
      />

      
   <Tab.Screen name="History" component={HistoryScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
};

export default CriminalTabs;

/* 🎨 STYLES */
const styles = StyleSheet.create({
  tabBar: {
    position: 'absolute',
    height: 66,
    paddingBottom: Platform.OS === 'ios' ? 18 : 8,
    paddingTop: 6,
    backgroundColor: '#ffffff',
    borderTopWidth: 0,

    elevation: 15,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: -2 },
  },

  label: {
    fontSize: 11,
    fontWeight: '700',
    marginBottom: 2,
  },

  icon: {
    width: 24,
    height: 24,
    resizeMode: 'contain',
  },

  fabContainer: {
    top: -24,
    justifyContent: 'center',
    alignItems: 'center',
  },

  fab: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',

    elevation: 12,
    shadowColor: '#000',
    shadowOpacity: 0.25,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
  },

  fabIcon: {
    width: 28,
    height: 28,
    tintColor: '#ffffff',
    resizeMode: 'contain',
  },
});