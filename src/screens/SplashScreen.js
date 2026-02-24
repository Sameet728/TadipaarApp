<<<<<<< HEAD
import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
  StatusBar,
  Image,
  ActivityIndicator,
} from 'react-native';
=======
import React, { useEffect } from 'react';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
>>>>>>> a25218992487378809772ad7ab17646154f81fac
import Colors from '../constants/colors';
import { getToken } from '../utils/storage';

const SplashScreen = ({ navigation }) => {
<<<<<<< HEAD
  const logoScale = useRef(new Animated.Value(0.85)).current;
  const fadeText = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    startAnim();
    checkAuth();
  }, []);

  const startAnim = () => {
    Animated.parallel([
      Animated.spring(logoScale, {
        toValue: 1,
        friction: 6,
        useNativeDriver: true,
      }),
      Animated.timing(fadeText, {
        toValue: 1,
        duration: 900,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const checkAuth = async () => {
    const token = await getToken();

    setTimeout(() => {
      if (token) navigation.replace('MainApp');
      else navigation.replace('Login');
    }, 1800);
=======
  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    const token = await getToken();

    if (token) {
   navigation.replace('MainApp');
   
    } else {
      navigation.replace('Login');
    }
>>>>>>> a25218992487378809772ad7ab17646154f81fac
  };

  return (
    <View style={styles.container}>
<<<<<<< HEAD
      <StatusBar barStyle="dark-content" />

      <Animated.Image
        source={require('../assets/police-logo.png')}
        style={[styles.logo, { transform: [{ scale: logoScale }] }]}
        resizeMode="contain"
      />

      <Animated.Text style={[styles.title, { opacity: fadeText }]}>
        Tadipaar Monitoring
      </Animated.Text>

      <Animated.Text style={[styles.subtitle, { opacity: fadeText }]}>
        Maharashtra Police
      </Animated.Text>

      <ActivityIndicator
        style={{ marginTop: 30 }}
        size="small"
        color={Colors.primary}
      />
=======
      <ActivityIndicator size="large" color={Colors.primary} />
>>>>>>> a25218992487378809772ad7ab17646154f81fac
    </View>
  );
};

export default SplashScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
<<<<<<< HEAD
    backgroundColor: '#ffffff',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  logo: {
    width: 110,
    height: 110,
    marginBottom: 16,
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
    color: '#0f172a',
    letterSpacing: 0.5,
  },
  subtitle: {
    fontSize: 13,
    color: '#64748b',
    marginTop: 4,
  },
});
=======
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.background,
  },
});
>>>>>>> a25218992487378809772ad7ab17646154f81fac
