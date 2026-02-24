import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  Alert,
<<<<<<< HEAD
  StatusBar,
  KeyboardAvoidingView,
  Platform,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
=======
} from 'react-native';
>>>>>>> a25218992487378809772ad7ab17646154f81fac
import Colors from '../constants/colors';
import API from '../api/api';
import { setToken } from '../utils/storage';
import AsyncStorage from '@react-native-async-storage/async-storage';

<<<<<<< HEAD
=======

>>>>>>> a25218992487378809772ad7ab17646154f81fac
const LoginScreen = ({ navigation }) => {
  const [loginId, setLoginId] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

<<<<<<< HEAD
  const handleLogin = async () => {
    if (!loginId || !password) {
      Alert.alert('Error', 'Please enter login ID and password');
      return;
    }

    try {
      setLoading(true);

      const res = await API.post('/criminal/login', {
        loginId,
        password,
      });

      const token = res.data.token;
      await setToken(token);

      if (res.data?.criminal?._id) {
        await AsyncStorage.setItem(
          'criminalId',
          res.data.criminal._id
        );
      }

      navigation.replace('MainApp');
    } catch (err) {
      Alert.alert(
        'Login Failed',
        err?.response?.data?.message || 'Something went wrong'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'left', 'right']}>
      <StatusBar barStyle="dark-content" />

      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <View style={styles.container}>
          {/* 🔷 HEADER */}
          <View style={styles.header}>
            <Image
              source={require('../assets/police-logo.png')}
              style={styles.logo}
              resizeMode="contain"
            />

            <Text style={styles.title}>
              Tadipaar Monitoring System
            </Text>

            <Text style={styles.subtitle}>
              Maharashtra Police
            </Text>
          </View>

          {/* 🔐 LOGIN CARD */}
          <View style={styles.cardWrapper}>
            <View style={styles.card}>
              <Text style={styles.cardTitle}>Secure Login</Text>

              <TextInput
                placeholder="Login ID"
                placeholderTextColor="#94a3b8"
                value={loginId}
                onChangeText={setLoginId}
                style={styles.input}
                autoCapitalize="none"
              />

              <TextInput
                placeholder="Password"
                placeholderTextColor="#94a3b8"
                value={password}
                onChangeText={setPassword}
                style={styles.input}
                secureTextEntry
              />

              <TouchableOpacity
                style={styles.button}
                onPress={handleLogin}
                disabled={loading}
                activeOpacity={0.9}
              >
                {loading ? (
                  <ActivityIndicator color="#fff" />
                ) : (
                  <Text style={styles.buttonText}>
                    LOGIN TO CONTINUE
                  </Text>
                )}
              </TouchableOpacity>
            </View>
          </View>

          {/* 🧠 FOOTER */}
          <Text style={styles.footer}>
            Authorized access only • Maharashtra Police
          </Text>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
=======
  

const handleLogin = async () => {
  if (!loginId || !password) {
    Alert.alert('Error', 'Please enter login ID and password');
    return;
  }

  try {
    setLoading(true);

    const res = await API.post('/criminal/login', {
      loginId,
      password,
    });

    const token = res.data.token;

    // ✅ store JWT
    await setToken(token);

    // 🔥🔥🔥 MOST IMPORTANT — store criminalId
    if (res.data?.criminal?._id) {
      await AsyncStorage.setItem(
        'criminalId',
        res.data.criminal._id
      );
      console.log('Saved criminalId:', res.data.criminal._id);
    } else {
      console.log('criminalId missing in login response');
    }

    navigation.replace('MainApp');
  } catch (err) {
    Alert.alert(
      'Login Failed',
      err?.response?.data?.message || 'Something went wrong'
    );
  } finally {
    setLoading(false);
  }
};

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Project Tadipaar</Text>
      <Text style={styles.subtitle}>Maharashtra Police</Text>

      <TextInput
        placeholder="Login ID"
        value={loginId}
        onChangeText={setLoginId}
        style={styles.input}
        autoCapitalize="none"
      />

      <TextInput
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        style={styles.input}
        secureTextEntry
      />

      <TouchableOpacity
        style={styles.button}
        onPress={handleLogin}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.buttonText}>LOGIN</Text>
        )}
      </TouchableOpacity>
    </View>
>>>>>>> a25218992487378809772ad7ab17646154f81fac
  );
};

export default LoginScreen;

const styles = StyleSheet.create({
<<<<<<< HEAD
  safe: {
    flex: 1,
    backgroundColor: '#f4f7fb',
  },

  flex: {
    flex: 1,
  },

  container: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 20,
  },

  header: {
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 22,
  },

  logo: {
    width: 68,
    height: 68,
    marginBottom: 10,
  },

  title: {
    fontSize: 26,
    fontWeight: '900',
    color: '#0f172a',
    letterSpacing: 0.3,
    textAlign: 'center',
  },

  subtitle: {
    marginTop: 6,
    color: '#64748b',
    fontSize: 13,
    textAlign: 'center',
  },

  cardWrapper: {
    marginTop: 10,
  },

  card: {
    backgroundColor: '#ffffff',
    borderRadius: 18,
    padding: 22,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },

  cardTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#0f172a',
    marginBottom: 14,
  },

  input: {
    backgroundColor: '#f8fafc',
    paddingVertical: 14,
    paddingHorizontal: 14,
    borderRadius: 12,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    fontSize: 14,
    color: '#0f172a',
  },

  button: {
    backgroundColor: Colors.primary,
    paddingVertical: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 6,
  },

  buttonText: {
    color: '#fff',
    fontWeight: '800',
    letterSpacing: 0.8,
    fontSize: 13,
  },

  footer: {
    textAlign: 'center',
    marginTop: 'auto',
    marginBottom: 16,
    color: '#94a3b8',
    fontSize: 11,
  },
});
=======
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    justifyContent: 'center',
    padding: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: Colors.primary,
    textAlign: 'center',
    marginBottom: 6,
  },
  subtitle: {
    textAlign: 'center',
    marginBottom: 40,
    color: '#555',
  },
  input: {
    backgroundColor: Colors.white,
    padding: 14,
    borderRadius: 10,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  button: {
    backgroundColor: Colors.primary,
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    letterSpacing: 1,
  },
});
>>>>>>> a25218992487378809772ad7ab17646154f81fac
