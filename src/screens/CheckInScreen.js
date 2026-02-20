import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  Alert,
  ActivityIndicator,
} from 'react-native';
import Colors from '../constants/colors';
import { launchCamera } from 'react-native-image-picker';
import Geolocation from 'react-native-geolocation-service';
import API from '../api/api';
import { getToken } from '../utils/storage';
import {
  requestCameraPermission,
  requestLocationPermission,
} from '../utils/permissions';

const CheckInScreen = () => {
  const [photo, setPhoto] = useState(null);
  const [loading, setLoading] = useState(false);

  // 📸 Capture Selfie
  const captureSelfie = async () => {
    const hasPermission = await requestCameraPermission();
    if (!hasPermission) {
      Alert.alert('Permission denied', 'Camera permission required');
      return;
    }

    launchCamera(
      { mediaType: 'photo', cameraType: 'front', quality: 0.6 },
      (response) => {
        if (response.didCancel) return;
        if (response.errorCode) {
          Alert.alert('Camera Error', response.errorMessage);
          return;
        }
        setPhoto(response.assets[0]);
      }
    );
  };

  // 📍 Get Location
  const getLocation = async () => {
    const hasPermission = await requestLocationPermission();
    if (!hasPermission) {
      throw new Error('Location permission denied');
    }

    return new Promise((resolve, reject) => {
      Geolocation.getCurrentPosition(
        (position) => {
          // ⭐ accuracy check (important)
          if (position.coords.accuracy > 150) {
            reject(new Error('Low GPS accuracy. Move to open area.'));
            return;
          }
          resolve(position.coords);
        },
        (error) => reject(error),
        { enableHighAccuracy: true, timeout: 15000, maximumAge: 10000 }
      );
    });
  };

  // ☁️ Submit Check-In
  const submitCheckIn = async () => {
    if (!photo) {
      Alert.alert('Error', 'Please capture selfie first');
      return;
    }

    try {
      setLoading(true);

      const coords = await getLocation();
      const token = await getToken();

      const formData = new FormData();
      formData.append('selfie', {
        uri: photo.uri,
        type: photo.type,
        name: photo.fileName || 'selfie.jpg',
      });

      formData.append('latitude', coords.latitude);
      formData.append('longitude', coords.longitude);

      const res = await API.post('/tadipaar/checkin', formData, {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'multipart/form-data',
        },
      });

      Alert.alert('Result', res.data.message || 'Check-in submitted');
      setPhoto(null);
    } catch (err) {
      Alert.alert(
        'Check-In Failed',
        err?.response?.data?.message || err.message
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Daily Check-In</Text>

      {photo && (
        <Image source={{ uri: photo.uri }} style={styles.preview} />
      )}

      <TouchableOpacity style={styles.button} onPress={captureSelfie}>
        <Text style={styles.buttonText}>CAPTURE SELFIE</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.button}
        onPress={submitCheckIn}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.buttonText}>SUBMIT CHECK-IN</Text>
        )}
      </TouchableOpacity>
    </View>
  );
};

export default CheckInScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    padding: 24,
    justifyContent: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Colors.primary,
    textAlign: 'center',
    marginBottom: 20,
  },
  preview: {
    width: '100%',
    height: 250,
    borderRadius: 12,
    marginBottom: 20,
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
});
