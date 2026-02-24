<<<<<<< HEAD
import React, { useEffect, useState, useCallback } from 'react';
=======
import React, { useEffect, useState } from 'react';
>>>>>>> a25218992487378809772ad7ab17646154f81fac
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
<<<<<<< HEAD
  Image,
  ScrollView,
  RefreshControl, // ✅ 1. Imported RefreshControl
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
=======
} from 'react-native';
>>>>>>> a25218992487378809772ad7ab17646154f81fac
import Colors from '../constants/colors';
import API from '../api/api';
import { removeToken, getToken } from '../utils/storage';
import AsyncStorage from '@react-native-async-storage/async-storage';

const ProfileScreen = ({ navigation }) => {
  const [loading, setLoading] = useState(true);
<<<<<<< HEAD
  const [refreshing, setRefreshing] = useState(false); // ✅ 2. Added refreshing state
=======
>>>>>>> a25218992487378809772ad7ab17646154f81fac
  const [criminal, setCriminal] = useState(null);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const token = await getToken();
      const criminalId = await AsyncStorage.getItem('criminalId');

<<<<<<< HEAD
=======
      if (!criminalId) {
        console.log('No criminalId found');
        setLoading(false);
        return;
      }

>>>>>>> a25218992487378809772ad7ab17646154f81fac
      const res = await API.get(`/criminal/${criminalId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

<<<<<<< HEAD
      setCriminal(res.data);
    } catch (err) {
=======
      console.log('Profile response:', res.data);

      setCriminal(res.data);
    } catch (err) {
      console.log(
        'Profile error:',
        err?.response?.data || err.message
      );
>>>>>>> a25218992487378809772ad7ab17646154f81fac
      Alert.alert('Error', 'Failed to load profile');
    } finally {
      setLoading(false);
    }
  };

<<<<<<< HEAD
  // ✅ 3. Created the pull-to-refresh handler
  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await fetchProfile(); // re-fetches the data
    setRefreshing(false);
  }, []);

=======
>>>>>>> a25218992487378809772ad7ab17646154f81fac
  const handleLogout = async () => {
    await removeToken();
    await AsyncStorage.removeItem('criminalId');
    navigation.replace('Login');
  };

  if (loading) {
    return (
<<<<<<< HEAD
      <SafeAreaView style={styles.center}>
        <ActivityIndicator size="large" color={Colors?.primary || '#0f172a'} />
      </SafeAreaView>
=======
      <View style={styles.center}>
        <ActivityIndicator size="large" color={Colors.primary} />
      </View>
>>>>>>> a25218992487378809772ad7ab17646154f81fac
    );
  }

  return (
<<<<<<< HEAD
    <SafeAreaView edges={['top']} style={styles.safe}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        // ✅ 4. Added the refreshControl prop to the ScrollView
        refreshControl={
          <RefreshControl 
            refreshing={refreshing} 
            onRefresh={onRefresh} 
            colors={[Colors?.primary || '#0f172a']} // Android loading spinner color
            tintColor={Colors?.primary || '#0f172a'} // iOS loading spinner color
          />
        }
      >
        {/* HEADER */}
        <Text style={styles.title}>Identity Profile</Text>
        <Text style={styles.subtitle}>
          Maharashtra Police Record
        </Text>

        {/* PROFILE CARD */}
        <View style={styles.profileCard}>
          <Image
            source={{
              uri:
                criminal?.photoUrl ||
                'https://cdn-icons-png.flaticon.com/512/149/149071.png',
            }}
            style={styles.avatar}
          />

          <Text style={styles.name}>
            {criminal?.name || 'N/A'}
          </Text>

          <View style={styles.activeBadge}>
            <Text style={styles.activeText}>ACTIVE RECORD</Text>
          </View>
        </View>

        {/* DETAILS CARD */}
        <View style={styles.detailsCard}>
          <Detail label="Login ID" value={criminal?.loginId} />
          <Detail label="Gender" value={criminal?.gender} />
          <Detail label="Age" value={criminal?.age} />
          <Detail label="Phone Number" value={criminal?.phone} />
        </View>

        {/* 🔥 LOGOUT */}
        <TouchableOpacity
          style={styles.logoutBtn}
          onPress={handleLogout}
        >
          <Text style={styles.logoutText}>SECURE LOGOUT</Text>
        </TouchableOpacity>

        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
};

/* 🔹 SMALL COMPONENT */
const Detail = ({ label, value }) => (
  <View style={{ marginBottom: 16 }}>
    <Text style={styles.label}>{label}</Text>
    <Text style={styles.value}>{value || 'N/A'}</Text>
  </View>
);

export default ProfileScreen;

/* 🎨 STYLES */
const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 120, 
=======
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
>>>>>>> a25218992487378809772ad7ab17646154f81fac
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
<<<<<<< HEAD
    fontSize: 26,
    fontWeight: '800',
    color: '#0f172a',
  },
  subtitle: {
    color: '#64748b',
    marginBottom: 18,
  },
  profileCard: {
    backgroundColor: '#ffffff',
    borderRadius: 18,
    padding: 24,
    alignItems: 'center',
    marginBottom: 18,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    elevation: 3,
  },
  avatar: {
    width: 110,
    height: 110,
    borderRadius: 55,
    marginBottom: 12,
  },
  name: {
    fontSize: 22,
    fontWeight: '800',
    color: '#0f172a',
    marginBottom: 10,
  },
  activeBadge: {
    backgroundColor: '#dcfce7',
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 20,
  },
  activeText: {
    color: '#16a34a',
    fontWeight: '700',
  },
  detailsCard: {
    backgroundColor: '#ffffff',
    borderRadius: 18,
    padding: 20,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    elevation: 2,
  },
  label: {
    color: '#64748b',
    marginBottom: 2,
  },
  value: {
    fontSize: 17,
    fontWeight: '700',
    color: '#0f172a',
  },
  logoutBtn: {
    backgroundColor: '#DC2626',
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: 'center',
  },
  logoutText: {
    color: '#ffffff',
    fontWeight: '800',
    letterSpacing: 0.5,
=======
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
>>>>>>> a25218992487378809772ad7ab17646154f81fac
  },
});