import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  ActivityIndicator,
  TouchableOpacity,
  Linking,
<<<<<<< HEAD
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
=======
} from 'react-native';
>>>>>>> a25218992487378809772ad7ab17646154f81fac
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
<<<<<<< HEAD
        orderId: res.data.orderId,
        startDate: res.data.startDate,
        endDate: res.data.endDate,
=======
        startDate: res.data.startDate,
        endDate: res.data.endDate,
        orderId: res.data.orderId,
>>>>>>> a25218992487378809772ad7ab17646154f81fac
      });

      setAreas(res.data.areas || []);
    } catch (err) {
<<<<<<< HEAD
=======
      console.log(
        'Areas error:',
        err?.response?.data || err.message
      );
>>>>>>> a25218992487378809772ad7ab17646154f81fac
      setAreas([]);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (date) => {
    if (!date) return 'N/A';
    return new Date(date).toLocaleDateString();
  };

<<<<<<< HEAD
=======
  // 🗺️ OPEN GOOGLE MAPS (NO API KEY)
>>>>>>> a25218992487378809772ad7ab17646154f81fac
  const openMap = (lat, lng) => {
    const url = `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`;
    Linking.openURL(url);
  };

  if (loading) {
    return (
<<<<<<< HEAD
      <SafeAreaView style={styles.safe}>
        <ActivityIndicator size="large" color={Colors.primary} />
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
    <SafeAreaView style={styles.safe} edges={['top', 'left', 'right']}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.container}>
        {/* 🔷 Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Restricted Zones</Text>
          <Text style={styles.subtitle}>
            You are legally prohibited from entering these areas
          </Text>
        </View>

        {/* 🚨 Order Authority Card */}
        {orderInfo && (
          <View style={styles.orderCard}>
            <View style={styles.orderHeader}>
              <Text style={styles.orderTitle}>
                Externment Order Active
              </Text>
              <View style={styles.orderBadge}>
                <Text style={styles.orderBadgeText}>ACTIVE</Text>
              </View>
            </View>

            <View style={styles.orderRow}>
              <View>
                <Text style={styles.orderLabel}>Start Date</Text>
                <Text style={styles.orderValue}>
                  {formatDate(orderInfo.startDate)}
                </Text>
              </View>

              <View>
                <Text style={styles.orderLabel}>End Date</Text>
                <Text style={styles.orderValue}>
                  {formatDate(orderInfo.endDate)}
                </Text>
              </View>
            </View>
          </View>
        )}

        {/* 📭 Empty */}
        {areas.length === 0 ? (
          <View style={styles.emptyBox}>
            <Text style={styles.emptyTitle}>No Restricted Areas</Text>
            <Text style={styles.emptySub}>
              You currently have no active restrictions.
            </Text>
          </View>
        ) : (
          <FlatList
            data={areas}
            keyExtractor={(item) => item._id.toString()}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: 30 }}
            renderItem={({ item }) => (
              <View style={styles.card}>
                {/* Area Header */}
                <View style={styles.cardHeader}>
                  <Text style={styles.areaName}>{item.areaName}</Text>

                  <View style={styles.dangerBadge}>
                    <Text style={styles.dangerText}>RESTRICTED</Text>
                  </View>
                </View>

                {/* Meta */}
                <Text style={styles.meta}>
                  Radius: {item.radiusKm} km
                </Text>

                <Text style={styles.meta}>
                  Lat: {item.latitude} • Lng: {item.longitude}
                </Text>

                {/* Warning */}
                <View style={styles.warningStrip}>
                  <Text style={styles.warningText}>
                    ⚠️ Entry into this zone is prohibited
                  </Text>
                </View>

                {/* Map Button */}
                <TouchableOpacity
                  style={styles.mapBtn}
                  activeOpacity={0.9}
                  onPress={() =>
                    openMap(item.latitude, item.longitude)
                  }
                >
                  <Text style={styles.mapBtnText}>VIEW ON MAP</Text>
                </TouchableOpacity>
              </View>
            )}
          />
        )}
      </View>
    </SafeAreaView>
=======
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
>>>>>>> a25218992487378809772ad7ab17646154f81fac
  );
};

export default RestrictedScreen;

const styles = StyleSheet.create({
<<<<<<< HEAD
  safe: {
    flex: 1,
    backgroundColor: '#f4f7fb',
  },

  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 6,
  },

  header: {
    marginBottom: 12,
  },

  title: {
    fontSize: 26,
    fontWeight: '800',
    color: '#0f172a',
  },

  subtitle: {
    color: '#64748b',
    fontSize: 13,
    marginTop: 2,
  },

  /* 🚨 ORDER CARD */
  orderCard: {
    backgroundColor: '#fff7ed',
    borderRadius: 16,
    padding: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#fed7aa',
  },

  orderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  orderTitle: {
    fontWeight: '800',
    color: '#c2410c',
    fontSize: 14,
  },

  orderBadge: {
    backgroundColor: '#dcfce7',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
  },

  orderBadgeText: {
    color: '#16a34a',
    fontSize: 10,
    fontWeight: '800',
  },

  orderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },

  orderLabel: {
    fontSize: 11,
    color: '#9a3412',
  },

  orderValue: {
    fontSize: 13,
    fontWeight: '800',
    color: '#7c2d12',
    marginTop: 2,
  },

  /* 📭 Empty */
  emptyBox: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingBottom: 80,
  },

  emptyTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#0f172a',
  },

  emptySub: {
    color: '#64748b',
    marginTop: 6,
    textAlign: 'center',
  },

  /* 📦 AREA CARD */
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 18,
    padding: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },

  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  areaName: {
    fontSize: 17,
    fontWeight: '800',
    color: '#0f172a',
  },

  dangerBadge: {
    backgroundColor: '#fee2e2',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },

  dangerText: {
    color: '#dc2626',
    fontWeight: '800',
    fontSize: 10,
    letterSpacing: 0.5,
  },

  meta: {
    marginTop: 6,
    color: '#64748b',
    fontSize: 12,
  },

  warningStrip: {
    marginTop: 10,
    backgroundColor: '#fff7ed',
    paddingVertical: 8,
    paddingHorizontal: 10,
    borderRadius: 8,
  },

  warningText: {
    color: '#c2410c',
    fontWeight: '700',
    fontSize: 12,
  },

  mapBtn: {
    marginTop: 12,
    backgroundColor: Colors.primary,
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
  },

  mapBtnText: {
    color: '#fff',
    fontWeight: '800',
    fontSize: 12,
    letterSpacing: 0.5,
=======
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
>>>>>>> a25218992487378809772ad7ab17646154f81fac
  },
});