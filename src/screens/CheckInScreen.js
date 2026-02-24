<<<<<<< HEAD
import React, { useEffect, useRef, useState } from 'react';
=======
import React, { useState } from 'react';
>>>>>>> a25218992487378809772ad7ab17646154f81fac
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
<<<<<<< HEAD
  ActivityIndicator,
  Alert,
  Image,
  Linking,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Camera, useCameraDevice } from 'react-native-vision-camera';
import Geolocation from 'react-native-geolocation-service';
import FaceDetection from '@react-native-ml-kit/face-detection';

import Colors from '../constants/colors';
import API from '../api/api';
import { getToken } from '../utils/storage';
import { requestLocationPermission } from '../utils/permissions';

const CheckInScreen = () => {
  const cameraRef = useRef(null);
  const device = useCameraDevice('front');

  const [photo, setPhoto] = useState(null);
  const [coords, setCoords] = useState(null);
  const [address, setAddress] = useState('');
  const [loading, setLoading] = useState(false);
  const [validating, setValidating] = useState(false);
  const [cameraPermission, setCameraPermission] = useState(false);

  // 🔐 CAMERA PERMISSION
  useEffect(() => {
    (async () => {
      const status = await Camera.requestCameraPermission();
      setCameraPermission(status === 'granted');
    })();
  }, []);

  // 📸 CAPTURE PHOTO
  const capturePhoto = async () => {
    try {
      if (!cameraRef.current) return;

      const photoFile = await cameraRef.current.takePhoto({
        qualityPrioritization: 'balanced',
      });

      // Safely construct the URI
      let localUri = photoFile.path;
      if (!localUri.startsWith('file://')) {
        localUri = `file://${localUri}`;
      }

      // ✅ FIX 1: Must use 'name', not 'fileName'
      const formattedPhoto = {
        uri: localUri,
        type: 'image/jpeg',
        name: 'selfie.jpg', 
      };

      setPhoto(formattedPhoto);

      const location = await getLocation();
      setCoords(location);
      await getAddress(location.latitude, location.longitude);
    } catch (err) {
      Alert.alert('Capture failed', err.message);
    }
  };

  // ☁️ SUBMIT
  // ☁️ SUBMIT
  const submitCheckIn = async () => {
    try {
      if (!photo || !coords) {
        Alert.alert('Error', 'Selfie or location missing');
        return;
      }

      setValidating(true);
      const validation = await validateSelfieQuality(photo.uri);

      if (!validation.ok) {
        setValidating(false);
        Alert.alert('Invalid Selfie', validation.msg);
        return;
      }

      setValidating(false);
      setLoading(true);

      const token = await getToken();

      const formData = new FormData();
      
      // Ensure the URI is perfectly formatted for React Native uploads
      let uploadUri = photo.uri;
      if (Platform.OS === 'android' && !uploadUri.startsWith('file:///')) {
         uploadUri = uploadUri.replace('file://', 'file:///');
      }

      formData.append('selfie', {
        uri: uploadUri,
        type: 'image/jpeg',
        name: 'selfie.jpg',
      });
      
      formData.append('latitude', String(coords.latitude)); 
      formData.append('longitude', String(coords.longitude));

      // 🚀 Using Native Fetch instead of Axios to bypass the Network Error
      const response = await fetch('https://tadipaar.onrender.com/api/tadipaar/checkin', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: 'application/json',
          // Notice: We do NOT set Content-Type. Fetch does it perfectly.
        },
        body: formData,
      });

      const responseData = await response.json();

      if (!response.ok) {
        throw new Error(responseData.message || responseData.violationReason || 'Upload failed');
      }

      Alert.alert('Success', 'Check-in submitted');
      retakePhoto();
      
    } catch (err) {
      console.log('Upload Error:', err);
      Alert.alert('Failed', err.message);
    } finally {
      setLoading(false);
      setValidating(false);
    }
  };

  // 🔁 RETAKE
  const retakePhoto = () => {
    setPhoto(null);
    setCoords(null);
    setAddress('');
  };

  // 📍 LOCATION
  const getLocation = async () => {
    const hasPermission = await requestLocationPermission();
    if (!hasPermission) throw new Error('Location permission denied');

    return new Promise((resolve, reject) => {
      Geolocation.getCurrentPosition(
        (pos) => resolve(pos.coords),
        (err) => reject(err),
        { enableHighAccuracy: true, timeout: 15000 }
=======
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
>>>>>>> a25218992487378809772ad7ab17646154f81fac
      );
    });
  };

<<<<<<< HEAD
  // 🌍 ADDRESS (robust)
  const getAddress = async (lat, lng) => {
    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 7000);

      const res = await fetch(
        `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat}&lon=${lng}`,
        {
          headers: {
            Accept: 'application/json',
            'User-Agent': 'tadipaar-app',
          },
          signal: controller.signal,
        }
      );

      clearTimeout(timeout);

      const data = await res.json();
      setAddress(data?.display_name || 'Address unavailable');
    } catch (err) {
      setAddress('Address unavailable');
    }
  };

  // 🧠 FACE VALIDATION (FIXED)
  const validateSelfieQuality = async (photoUri) => {
    try {
      if (!photoUri) {
        return { ok: false, msg: 'Invalid image' };
      }

      console.log('Checking face on:', photoUri);

      // ✅ Pass photoUri directly. DO NOT strip 'file://' as native modules need it to parse the path properly.
      const faces = await FaceDetection.detect(photoUri, {
        performanceMode: 'fast',
        landmarkMode: 'none',
        contourMode: 'none',
        classificationMode: 'none',
        minFaceSize: 0.15,
      });

      console.log('Faces found:', faces?.length);

      // ❌ no face
      if (!faces || faces.length === 0) {
        return { ok: false, msg: 'No human face detected' };
      }

      // ❌ multiple faces
      if (faces.length > 1) {
        return { ok: false, msg: 'Multiple faces detected' };
      }

      const face = faces[0];

      // ❌ face too small (relaxed)
      if (face?.bounds?.width < 80) {
        return { ok: false, msg: 'Move closer to camera' };
      }

      return { ok: true };
    } catch (err) {
      console.log('Face detection error FULL:', err);
      return { ok: false, msg: 'Face detection engine error' };
    }
  };

  // 🗺️ OPEN MAPS
  const openMaps = () => {
    if (!coords) return;
    Linking.openURL(
      `http://maps.google.com/maps?q=${coords.latitude},${coords.longitude}` // ✅ Fixed this URL format
    );
  };

  // ☁️ SUBMIT
  

  // ⏳ LOADING CAMERA
  if (!device || !cameraPermission) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={Colors?.primary || '#000'} />
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Secure Face Check-In</Text>

      {/* CAMERA */}
      {!photo ? (
        <View style={styles.cameraWrapper}>
          <Camera
            ref={cameraRef}
            style={StyleSheet.absoluteFill}
            device={device}
            isActive={true}
            photo={true}
          />

          <View style={styles.faceCircle} />

          <TouchableOpacity style={styles.captureBtn} onPress={capturePhoto} />
        </View>
      ) : (
        <Image source={{ uri: photo.uri }} style={styles.preview} />
      )}

      {/* INFO */}
      {coords && (
        <View style={styles.infoBox}>
          <Text style={styles.info}>📍 {address}</Text>
          <Text style={styles.info}>Lat: {coords.latitude}</Text>
          <Text style={styles.info}>Lng: {coords.longitude}</Text>

          <TouchableOpacity style={styles.mapBtn} onPress={openMaps}>
            <Text style={{ color: '#fff', fontWeight: '700' }}>
              VIEW MAP
            </Text>
          </TouchableOpacity>
        </View>
      )}

      {/* ACTIONS */}
      {photo && (
        <View style={styles.actionRow}>
          <TouchableOpacity style={styles.retakeBtn} onPress={retakePhoto}>
            <Text style={styles.retakeText}>RETAKE</Text>
          </TouchableOpacity>

          {coords && (
            <TouchableOpacity
              style={styles.submitBtn}
              onPress={submitCheckIn}
              disabled={loading || validating}
            >
              {loading || validating ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <Text style={styles.submitText}>SUBMIT</Text>
              )}
            </TouchableOpacity>
          )}
        </View>
      )}
    </SafeAreaView>
=======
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
>>>>>>> a25218992487378809772ad7ab17646154f81fac
  );
};

export default CheckInScreen;

<<<<<<< HEAD
/* 🎨 STYLES */
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8fafc', padding: 16 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  title: {
    fontSize: 22,
    fontWeight: '800',
    color: Colors?.primary || '#000',
    marginBottom: 10,
  },
  cameraWrapper: {
    height: 340,
    borderRadius: 20,
    overflow: 'hidden',
    marginBottom: 16,
    backgroundColor: '#000',
  },
  faceCircle: {
    position: 'absolute',
    top: '25%',
    alignSelf: 'center',
    width: 220,
    height: 220,
    borderRadius: 110,
    borderWidth: 3,
    borderColor: '#22c55e',
  },
  captureBtn: {
    position: 'absolute',
    bottom: 20,
    alignSelf: 'center',
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: '#fff',
  },
  preview: {
    width: '100%',
    height: 300,
    borderRadius: 16,
    marginBottom: 12,
  },
  infoBox: {
    backgroundColor: '#0f172a',
    padding: 14,
    borderRadius: 12,
    marginBottom: 12,
  },
  info: { color: '#fff', fontSize: 12, marginBottom: 4 },
  mapBtn: {
    backgroundColor: Colors?.primary || '#000',
    padding: 10,
    borderRadius: 8,
    marginTop: 8,
    alignItems: 'center',
  },
  actionRow: {
    flexDirection: 'row',
    gap: 12,
  },
  retakeBtn: {
    flex: 1,
    borderWidth: 1.5,
    borderColor: '#64748b',
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  retakeText: {
    color: '#334155',
    fontWeight: '800',
  },
  submitBtn: {
    flex: 1,
    backgroundColor: Colors?.primary || '#000',
    padding: 16,
    borderRadius: 14,
    alignItems: 'center',
  },
  submitText: { color: '#fff', fontWeight: '800' },
});
=======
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
>>>>>>> a25218992487378809772ad7ab17646154f81fac
