import { StatusBar } from 'expo-status-bar';
import { Alert, Button, StyleSheet, View, Text } from 'react-native';
import React, { useRef, useState } from 'react';
import * as Location from 'expo-location';

export default function App() {
  const [startButtonVisible, setStartButtonVisible] = useState(true);
  const [stopButtonVisible, setStopButtonVisible] = useState(false);
  const [distanceCovered, setDistanceCovered] = useState(0);
  const [subscription, setSubscription] = useState(null);
  const watchID = useRef(null);
  const lastLatitude = useRef(null);
  const lastLongitude = useRef(null);

  const requestLocationPermission = async () => {
    //const { status } = await Location.requestForegroundPermissionsAsync();
    let { status } = await Location.requestForegroundPermissionsAsync();
    console.log(status)
    if (status !== 'granted') {
      Alert.alert('Permission denied', 'Location permission is needed to track your run.');
      return false;
    }
    return true;
  };

  const startTracking = async () => {
    console.log('Started Tracking');
    setStartButtonVisible(false);
    setStopButtonVisible(true);

    setDistanceCovered(0);
    // Start watching the position
    let { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== 'granted') {
      console.log('Permission to access location was denied');
      return;
    }
    const sub = await Location.watchPositionAsync( {accuracy: Location.Accuracy.BestForNavigation, distanceInterval : 10}, handleGpsInfo);
    setSubscription(sub)
  };

  const handleGpsInfo = (position) => {
    console.log(position.coords)
    if (position.coords.accuracy < 160){
      if (lastLongitude.current !== null && lastLatitude.current !== null) {
        console.log("distance being gathered");
        let distance = getDistance(lastLatitude.current, lastLongitude.current, position.coords.latitude, position.coords.longitude);
        setDistanceCovered((prevDistance) => prevDistance + distance);
      }
      lastLongitude.current = position.coords.longitude;
      lastLatitude.current = position.coords.latitude;
    }
    }


  const stopTracking = async () => {
    setStopButtonVisible(false);
    setStartButtonVisible(true);
    // Properly unsubscribe and stop watching position
    subscription.remove()
    setSubscription(null);
    setDistanceCovered(0);
    lastLongitude.current = null;
    lastLatitude.current = null;
  };

  const getDistance = (lat1, lon1, lat2, lon2) => {
    const R = 6371; // Radius of the Earth in km
    const dLat = (lat2 - lat1) * (Math.PI / 180);
    const dLon = (lon2 - lon1) * (Math.PI / 180);
    const a =
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(lat1 * (Math.PI / 180)) * Math.cos(lat2 * (Math.PI / 180)) *
        Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    const distance = R * c; // Distance in km
    return distance * 1000;
  };

  return (
      <View style={styles.container}>
        {startButtonVisible && (
            <Button
                id="startButton"
                onPress={startTracking}
                title="Start"
                color="#841584"
                accessibilityLabel="Start tracking"
            />
        )}
        {stopButtonVisible && (
            <Button
                id="stopButton"
                onPress={stopTracking}
                title="Stop"
                color="#841584"
                accessibilityLabel="Stop tracking"
            />
        )}
        <Text>Distance is {distanceCovered?.toString()}m</Text>
        <StatusBar style="auto" />
      </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});