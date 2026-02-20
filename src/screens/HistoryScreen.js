import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  ActivityIndicator,
  Image,
  TouchableOpacity,
  Linking,
} from 'react-native';
import Colors from '../constants/colors';
import API from '../api/api';
import { getToken } from '../utils/storage';
import AsyncStorage from '@react-native-async-storage/async-storage';

const HistoryScreen = () => {
  const [loading, setLoading] = useState(true);
  const [records, setRecords] = useState([]);

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      const token = await getToken();
      const criminalId = await AsyncStorage.getItem('criminalId');

      const res = await API.get(
        `/tadipaar/records/${criminalId}`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      console.log('History response:', res.data);
      setRecords(res.data || []);
    } catch (err) {
      console.log(
        'History error:',
        err?.response?.data || err.message
      );
      setRecords([]);
    } finally {
      setLoading(false);
    }
  };

  // 📅 Format date & time
  const formatDateTime = (date) => {
    if (!date) return 'N/A';
    return new Date(date).toLocaleString();
  };

  // 🎨 Status color
  const getStatusColor = (status) => {
    if (status === 'compliant') return '#2E7D32';
    if (status === 'location_violation') return '#D32F2F';
    if (status === 'not_reported') return '#F57C00';
    return '#555';
  };

  // 🗺️ Open Google Maps
  const openMap = (lat, lng) => {
    const url = `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`;
    Linking.openURL(url);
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
      <Text style={styles.title}>Check-In History</Text>

      {records.length === 0 ? (
        <View style={styles.center}>
          <Text>No records found</Text>
        </View>
      ) : (
        <FlatList
          data={records}
          keyExtractor={(item) => item._id.toString()}
          renderItem={({ item }) => (
            <View style={styles.card}>
              {/* 📸 Selfie */}
              <Image
                source={{ uri: item.selfieUrl }}
                style={styles.image}
              />

              {/* 📅 Date */}
              <Text style={styles.date}>
                {formatDateTime(item.date)}
              </Text>

              {/* 📍 Location */}
              <Text style={styles.meta}>
                Latitude: {item.latitude}
              </Text>
              <Text style={styles.meta}>
                Longitude: {item.longitude}
              </Text>

              {/* 🚦 Status */}
              <Text
                style={[
                  styles.status,
                  { color: getStatusColor(item.status) },
                ]}
              >
                Status: {item.status.replace('_', ' ')}
              </Text>

              {/* ⚠️ Violation */}
              {item.violationReason ? (
                <Text style={styles.violation}>
                  ⚠️ {item.violationReason}
                </Text>
              ) : null}

              {/* 🗺️ View Map Button */}
              <TouchableOpacity
                style={styles.mapBtn}
                onPress={() =>
                  openMap(item.latitude, item.longitude)
                }
              >
                <Text style={styles.mapBtnText}>
                  📍 View Location
                </Text>
              </TouchableOpacity>
            </View>
          )}
        />
      )}
    </View>
  );
};

export default HistoryScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    padding: 20,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: Colors.primary,
    marginBottom: 16,
  },
  card: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    marginBottom: 14,
    elevation: 3,
  },
  image: {
    width: '100%',
    height: 180,
    borderRadius: 10,
    marginBottom: 10,
  },
  date: {
    fontWeight: 'bold',
    marginBottom: 6,
  },
  meta: {
    color: '#555',
  },
  status: {
    marginTop: 6,
    fontWeight: 'bold',
    textTransform: 'capitalize',
  },
  violation: {
    marginTop: 6,
    color: '#D32F2F',
    fontWeight: 'bold',
  },
  mapBtn: {
    marginTop: 12,
    backgroundColor: Colors.primary,
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
  },
  mapBtnText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});