import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  Alert,
} from 'react-native';
import Colors from '../constants/colors';
import API from '../api/api';
import { setToken } from '../utils/storage';
import AsyncStorage from '@react-native-async-storage/async-storage';


const LoginScreen = ({ navigation }) => {
  const [loginId, setLoginId] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  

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
  );
};

export default LoginScreen;

const styles = StyleSheet.create({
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
