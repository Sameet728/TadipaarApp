import React from 'react';
<<<<<<< HEAD
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
=======
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
>>>>>>> a25218992487378809772ad7ab17646154f81fac
import Colors from '../constants/colors';

const CriminalHome = ({ navigation }) => {
  return (
<<<<<<< HEAD
    <SafeAreaView style={styles.safe} edges={['top', 'left', 'right']}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.screen}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scroll}
        >
          {/* 🔷 HEADER */}
          <View style={styles.header}>
            <Text style={styles.welcome}>Welcome</Text>
            <Text style={styles.role}>Externed Person Dashboard</Text>

            <View style={styles.statusBadge}>
              <View style={styles.statusDot} />
              <Text style={styles.statusText}>ACTIVE MONITORING</Text>
            </View>
          </View>

          {/* 🚨 TODAY PRIORITY CARD */}
          <View style={styles.priorityCard}>
            <Text style={styles.priorityTitle}>
              Today's Mandatory Check-In
            </Text>

            <Text style={styles.prioritySubtitle}>
              You must submit your daily presence to remain compliant
              with externment conditions.
            </Text>

            <TouchableOpacity
              style={styles.primaryButton}
              activeOpacity={0.9}
              onPress={() => navigation.navigate('CheckIn')}
            >
              <Text style={styles.primaryText}>START CHECK-IN</Text>
            </TouchableOpacity>
          </View>

          {/* 📊 HISTORY CARD */}
          <View style={styles.historyCard}>
            <Text style={styles.secondaryTitle}>
              Check-In Records
            </Text>

            <Text style={styles.secondarySubtitle}>
              Review your previously submitted check-ins.
            </Text>

            <TouchableOpacity
              style={styles.outlineButton}
              activeOpacity={0.9}
              onPress={() => navigation.navigate('History')}
            >
              <Text style={styles.outlineText}>VIEW HISTORY</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>

        {/* 🧠 BOTTOM SYSTEM BAR */}
        <View style={styles.bottomBar}>
          <Text style={styles.footer}>
            Maharashtra Police Monitoring System
          </Text>
        </View>
      </View>
    </SafeAreaView>
=======
    <View style={styles.container}>
      <Text style={styles.title}>Welcome</Text>
      <Text style={styles.subtitle}>Externed Person Dashboard</Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate('CheckIn')}
      >
        <Text style={styles.buttonText}>DAILY CHECK-IN</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.buttonOutline}
        onPress={() => navigation.navigate('History')}
      >
        <Text style={styles.buttonOutlineText}>VIEW HISTORY</Text>
      </TouchableOpacity>
    </View>
>>>>>>> a25218992487378809772ad7ab17646154f81fac
  );
};

export default CriminalHome;

const styles = StyleSheet.create({
<<<<<<< HEAD
  safe: {
    flex: 1,
    backgroundColor: '#f4f7fb',
  },

  screen: {
    flex: 1,
  },

  scroll: {
    padding: 20,
    paddingBottom: 30,
  },

  /* 🔷 HEADER */
  header: {
    marginTop: 6,
    marginBottom: 22,
  },

  welcome: {
    color: '#64748b',
    fontSize: 13,
  },

  role: {
    color: '#0f172a',
    fontSize: 26,
    fontWeight: '800',
    marginTop: 2,
  },

  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    marginTop: 12,
    backgroundColor: '#dcfce7',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },

  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#16a34a',
    marginRight: 6,
  },

  statusText: {
    color: '#16a34a',
    fontSize: 12,
    fontWeight: '700',
  },

  /* 🚨 PRIORITY CARD */
  priorityCard: {
    backgroundColor: '#ffffff',
    borderRadius: 18,
    padding: 22,
    marginBottom: 18,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    elevation: 2,
  },

  priorityTitle: {
    color: '#0f172a',
    fontSize: 19,
    fontWeight: '800',
    marginBottom: 8,
  },

  prioritySubtitle: {
    color: '#64748b',
    fontSize: 13,
    lineHeight: 18,
    marginBottom: 18,
  },

  primaryButton: {
    backgroundColor: Colors.primary,
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: 'center',
  },

  primaryText: {
    color: '#ffffff',
    fontWeight: '800',
    letterSpacing: 0.6,
  },

  /* 📊 HISTORY CARD */
  historyCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },

  secondaryTitle: {
    color: '#0f172a',
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 6,
  },

  secondarySubtitle: {
    color: '#64748b',
    fontSize: 13,
    marginBottom: 14,
  },

  outlineButton: {
    borderWidth: 1.5,
    borderColor: Colors.primary,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },

  outlineText: {
    color: Colors.primary,
    fontWeight: '700',
  },

  /* 🧠 BOTTOM BAR */
  bottomBar: {
    paddingVertical: 14,
    paddingHorizontal: 20,
    backgroundColor: '#f4f7fb',
    borderTopWidth: 1,
    borderColor: '#e2e8f0',
  },

  footer: {
    textAlign: 'center',
    color: '#94a3b8',
    fontSize: 11,
    letterSpacing: 0.4,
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
    fontSize: 26,
    fontWeight: 'bold',
    color: Colors.primary,
    textAlign: 'center',
  },
  subtitle: {
    textAlign: 'center',
    marginBottom: 40,
    color: '#555',
  },
  button: {
    backgroundColor: Colors.primary,
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 14,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  buttonOutline: {
    borderWidth: 2,
    borderColor: Colors.primary,
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
  },
  buttonOutlineText: {
    color: Colors.primary,
    fontWeight: 'bold',
  },
});
>>>>>>> a25218992487378809772ad7ab17646154f81fac
