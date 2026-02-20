import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
} from 'react-native';
import Colors from '../constants/colors';
import API from '../api/api';
import { removeToken, getToken } from '../utils/storage';
import AsyncStorage from '@react-native-async-storage/async-storage';

const ProfileScreen = ({ navigation }) => {
  const [loading, setLoading] = useState(true);
  const [criminal, setCriminal] = useState(null);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const token = await getToken();
      const criminalId = await AsyncStorage.getItem('criminalId');

      if (!criminalId) {
        console.log('No criminalId found');
        setLoading(false);
        return;
      }

      const res = await API.get(`/criminal/${criminalId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      console.log('Profile response:', res.data);

      setCriminal(res.data);
    } catch (err) {
      console.log(
        'Profile error:',
        err?.response?.data || err.message
      );
      Alert.alert('Error', 'Failed to load profile');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    await removeToken();
    await AsyncStorage.removeItem('criminalId');
    navigation.replace('Login');
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={Colors.primary} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Profile</Text>

      <View style={styles.card}>
        <Text style={styles.label}>Name</Text>
        <Text style={styles.value}>{criminal?.name || 'N/A'}</Text>

        <Text style={styles.label}>Login ID</Text>
        <Text style={styles.value}>{criminal?.loginId || 'N/A'}</Text>

        <Text style={styles.label}>Phone</Text>
        <Text style={styles.value}>{criminal?.phone || 'N/A'}</Text>
      </View>

      <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
        <Text style={styles.logoutText}>LOGOUT</Text>
      </TouchableOpacity>
    </View>
  );
};

export default ProfileScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    padding: 24,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Colors.primary,
    marginBottom: 20,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    marginBottom: 30,
    elevation: 3,
  },
  label: {
    color: '#777',
    marginTop: 10,
  },
  value: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#222',
  },
  logoutBtn: {
    backgroundColor: '#D32F2F',
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
  },
  logoutText: {
    color: '#fff',
    fontWeight: 'bold',
    letterSpacing: 1,
  },
});