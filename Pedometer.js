import { StatusBar } from 'expo-status-bar';
import React, { useState, useEffect } from 'react';
import { Button, StyleSheet, Text, View, Platform } from 'react-native';
import { Pedometer } from 'expo-sensors';

export default function App() {
  const [buttonText, setButtonText] = useState('START');
  const [distance, setDistance] = useState(0);
  const [tracking, setTracking] = useState(false);
  const [stepCount, setStepCount] = useState(0);
  const [startStepCount, setStartStepCount] = useState(0);
  const stride_length = 0.762;

  useEffect(() => {
    let subscription;
    if (tracking) {
      // Start watching the Pedometer API
      Pedometer.isAvailableAsync().then((result) => {
        if (result) {
          subscription = Pedometer.watchStepCount(({ steps }) => {
            if (tracking) {
              setStepCount(steps - startStepCount);  // Update step count
            }
          });
        }
      });
    } else if (subscription) {
      // If tracking stops, remove the subscription
      subscription.remove();
    }

    return () => {
      if (subscription) subscription.remove();
    };
  }, [tracking, startStepCount]);

  const handlePress = () => {
    if (tracking) {
      // When stopping, calculate final distance and send data
      const finalDistance = parseFloat((stepCount * stride_length).toFixed(2));
      setDistance(finalDistance);
      setButtonText('START');  // Change button text to START
    } else {
      // When starting, reset step count and distance
      setStartStepCount(stepCount);  // Store the initial step count
      setStepCount(0);  // Reset step count
      setDistance(0);  // Reset distance
      setButtonText('END');  // Change button text to END
    }
    setTracking(!tracking);  // Toggle tracking state
  };

  return (
      <View style={styles.container}>
        <Text>Steps Taken: {stepCount}</Text>
        <Text>Distance Ran: {distance} meters</Text>
        <Button title={buttonText} onPress={handlePress} />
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
