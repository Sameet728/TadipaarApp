import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  ActivityIndicator,
  TouchableOpacity,
  Linking,
} from 'react-native';
import Colors from '../constants/colors';
import API from '../api/api';
import { getToken } from '../utils/storage';

const RestrictedScreen = () => {
  const [loading, setLoading] = useState(true);
  const [areas, setAreas] = useState([]);
  const [orderInfo, setOrderInfo] = useState(null);

  useEffect(() => {
    fetchAreas();
  }, []);

  const fetchAreas = async () => {
    try {
      const token = await getToken();

      const res = await API.get('/tadipaar/my-areas', {
        headers: { Authorization: `Bearer ${token}` },
      });

      setOrderInfo({
        startDate: res.data.startDate,
        endDate: res.data.endDate,
        orderId: res.data.orderId,
      });

      setAreas(res.data.areas || []);
    } catch (err) {
      console.log(
        'Areas error:',
        err?.response?.data || err.message
      );
      setAreas([]);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (date) => {
    if (!date) return 'N/A';
    return new Date(date).toLocaleDateString();
  };

  // 🗺️ OPEN GOOGLE MAPS (NO API KEY)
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
      <Text style={styles.title}>Restricted Areas</Text>

      <FlatList
        data={areas}
        keyExtractor={(item) => item._id.toString()}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.area}>{item.areaName}</Text>

            {orderInfo && (
              <View style={styles.periodBox}>
                <Text style={styles.periodTitle}>
                  Externment Period
                </Text>
                <Text style={styles.periodText}>
                  Start: {formatDate(orderInfo.startDate)}
                </Text>
                <Text style={styles.periodText}>
                  End: {formatDate(orderInfo.endDate)}
                </Text>
              </View>
            )}

            <Text style={styles.meta}>
              Radius: {item.radiusKm} km
            </Text>
            <Text style={styles.meta}>
              Created: {formatDate(item.createdAt)}
            </Text>

            <Text style={styles.warning}>
              ⚠️ Stay outside this area
            </Text>

            {/* ✅ VIEW LOCATION BUTTON */}
            <TouchableOpacity
              style={styles.mapBtn}
              onPress={() => openMap(item.latitude, item.longitude)}
            >
              <Text style={styles.mapBtnText}>
                📍 View Location
              </Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
};

export default RestrictedScreen;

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
    fontSize: 22,
    fontWeight: 'bold',
    color: Colors.primary,
    marginBottom: 16,
  },
  card: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 12,
    marginBottom: 12,
    elevation: 3,
  },
  area: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  periodBox: {
    backgroundColor: '#FFF3E0',
    padding: 10,
    borderRadius: 8,
    marginVertical: 10,
  },
  periodTitle: {
    fontWeight: 'bold',
    color: Colors.primary,
  },
  periodText: {
    fontSize: 13,
    color: '#444',
  },
  meta: {
    marginTop: 4,
    color: '#555',
  },
  warning: {
    marginTop: 10,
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