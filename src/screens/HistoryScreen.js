import React, { useEffect, useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  ActivityIndicator,
  Image,
  TouchableOpacity,
  Linking,
  StatusBar,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Colors from '../constants/colors';
import API from '../api/api';
import { getToken } from '../utils/storage';
import AsyncStorage from '@react-native-async-storage/async-storage';

const FILTERS = [
  { key: 'all', label: 'ALL' },
  { key: 'compliant', label: 'COMPLIANT' },
  { key: 'location_violation', label: 'VIOLATION' },
  { key: 'not_reported', label: 'NOT REPORTED' },
];

const HistoryScreen = () => {
  const [loading, setLoading] = useState(true);
  const [records, setRecords] = useState([]);
  const [activeFilter, setActiveFilter] = useState('all');

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      const token = await getToken();
      const criminalId = await AsyncStorage.getItem('criminalId');

      const res = await API.get(`/tadipaar/records/${criminalId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      setRecords(res.data || []);
    } catch (err) {
      setRecords([]);
    } finally {
      setLoading(false);
    }
  };

  const filteredRecords = useMemo(() => {
    if (activeFilter === 'all') return records;
    return records.filter((r) => r.status === activeFilter);
  }, [records, activeFilter]);

  const formatDateTime = (date) => {
    if (!date) return 'N/A';
    return new Date(date).toLocaleString();
  };

  const getStatusConfig = (status) => {
    switch (status) {
      case 'compliant':
        return { color: '#16a34a', bg: '#dcfce7', label: 'COMPLIANT' };
      case 'location_violation':
        return { color: '#dc2626', bg: '#fee2e2', label: 'VIOLATION' };
      case 'not_reported':
        return { color: '#f59e0b', bg: '#fef3c7', label: 'NOT REPORTED' };
      default:
        return { color: '#64748b', bg: '#e2e8f0', label: status };
    }
  };

  const openMap = (lat, lng) => {
    const url = `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`;
    Linking.openURL(url);
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.safe}>
        <ActivityIndicator size="large" color={Colors.primary} />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'left', 'right']}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.container}>
        {/* 🔷 Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Check-In Records</Text>
          <Text style={styles.subtitle}>
            Monitor your compliance history
          </Text>
        </View>

        {/* 🔍 Filters */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterRow}
        >
          {FILTERS.map((f) => {
            const active = activeFilter === f.key;
            return (
              <TouchableOpacity
                key={f.key}
                activeOpacity={0.85}
                style={[
                  styles.filterChip,
                  active && styles.filterChipActive,
                ]}
                onPress={() => setActiveFilter(f.key)}
              >
                <Text
                  style={[
                    styles.filterText,
                    active && styles.filterTextActive,
                  ]}
                >
                  {f.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* 📭 Empty */}
        {filteredRecords.length === 0 ? (
          <View style={styles.emptyBox}>
            <Text style={styles.emptyTitle}>No Records Found</Text>
            <Text style={styles.emptySub}>
              Try selecting a different filter.
            </Text>
          </View>
        ) : (
          <FlatList
            data={filteredRecords}
            keyExtractor={(item) => item._id.toString()}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.listContent}
            renderItem={({ item }) => {
              const status = getStatusConfig(item.status);

              return (
                <View style={styles.card}>
                  <Image
                    source={{ uri: item.selfieUrl }}
                    style={styles.image}
                  />

                  <View style={styles.topRow}>
                    <Text style={styles.date}>
                      {formatDateTime(item.date)}
                    </Text>

                    <View
                      style={[
                        styles.statusBadge,
                        { backgroundColor: status.bg },
                      ]}
                    >
                      <Text
                        style={[
                          styles.statusText,
                          { color: status.color },
                        ]}
                      >
                        {status.label}
                      </Text>
                    </View>
                  </View>

                  <Text style={styles.meta}>
                    Lat: {item.latitude} • Lng: {item.longitude}
                  </Text>

                  {item.violationReason ? (
                    <Text style={styles.violation}>
                      ⚠️ {item.violationReason}
                    </Text>
                  ) : null}

                  <TouchableOpacity
                    style={styles.mapBtn}
                    activeOpacity={0.9}
                    onPress={() =>
                      openMap(item.latitude, item.longitude)
                    }
                  >
                    <Text style={styles.mapBtnText}>
                      VIEW LOCATION
                    </Text>
                  </TouchableOpacity>
                </View>
              );
            }}
          />
        )}
      </View>
    </SafeAreaView>
  );
};

export default HistoryScreen;

const styles = StyleSheet.create({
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
    marginBottom: 10,
  },

  title: {
    fontSize: 26,
    fontWeight: '800',
    color: '#0f172a',
  },

  subtitle: {
    color: '#64748b',
    marginTop: 2,
    fontSize: 13,
  },

  /* 🔍 FILTERS */
  filterRow: {
    paddingVertical: 6,
    marginBottom: 12,
  },

  filterChip: {
    height: 34,
    paddingHorizontal: 14,
    borderRadius: 10,
    backgroundColor: '#e5e7eb',
    marginRight: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },

  filterChipActive: {
    backgroundColor: Colors.primary,
  },

  filterText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#374151',
  },

  filterTextActive: {
    color: '#ffffff',
  },

  /* 📭 EMPTY */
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
    fontSize: 13,
  },

  listContent: {
    paddingBottom: 30,
    paddingTop: 4,
  },

  /* 📦 CARD */
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 14,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },

  image: {
    width: '100%',
    height: 170,
    borderRadius: 10,
    marginBottom: 8,
  },

  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  date: {
    fontSize: 12,
    fontWeight: '700',
    color: '#0f172a',
  },

  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 10,
  },

  statusText: {
    fontSize: 10,
    fontWeight: '800',
  },

  meta: {
    marginTop: 6,
    color: '#64748b',
    fontSize: 12,
  },

  violation: {
    marginTop: 6,
    color: '#dc2626',
    fontWeight: '700',
    fontSize: 12,
  },

  mapBtn: {
    marginTop: 10,
    backgroundColor: Colors.primary,
    paddingVertical: 11,
    borderRadius: 10,
    alignItems: 'center',
  },

  mapBtnText: {
    color: '#fff',
    fontWeight: '800',
    fontSize: 12,
    letterSpacing: 0.5,
  },
});