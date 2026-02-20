import React from 'react';
import { View, StyleSheet, Text } from 'react-native';
import MapView, { Marker, Circle } from 'react-native-maps';

const RestrictedMapScreen = ({ route }) => {
  const { latitude, longitude, radiusKm, areaName } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{areaName}</Text>

      <MapView
        style={styles.map}
        initialRegion={{
          latitude: latitude,
          longitude: longitude,
          latitudeDelta: 0.05,
          longitudeDelta: 0.05,
        }}
      >
        <Marker coordinate={{ latitude, longitude }} title={areaName} />

        <Circle
          center={{ latitude, longitude }}
          radius={radiusKm * 1000} // km → meters
          strokeColor="red"
          fillColor="rgba(255,0,0,0.2)"
        />
      </MapView>
    </View>
  );
};

export default RestrictedMapScreen;

const styles = StyleSheet.create({
  container: { flex: 1 },
  title: {
    textAlign: 'center',
    padding: 10,
    fontWeight: 'bold',
    fontSize: 16,
  },
  map: { flex: 1 },
});