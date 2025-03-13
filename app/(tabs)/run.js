import { StatusBar } from 'expo-status-bar';
import { Alert, Button, StyleSheet, View, Text, TouchableOpacity, SafeAreaView } from 'react-native';
import React, { useRef, useState, useEffect } from 'react';
import * as Location from 'expo-location';
import { Pedometer } from 'expo-sensors';


const run = () => {
    const [tracking, setTracking] = useState(false);
    const [stepCount, setStepCount] = useState(0);
    const [startStepCount, setStartStepCount] = useState(0);
    const [startButtonVisible, setStartButtonVisible] = useState(true);
    const [stopButtonVisible, setStopButtonVisible] = useState(false);
    const [distanceCovered, setDistanceCovered] = useState(0);
    const [subscription, setSubscription] = useState(null);
    const lastLatitude = useRef(null);
    const lastLongitude = useRef(null);
    const [time, setTime] = useState(0);
    const intervalRef = useRef(null);
    const startTimeRef = useRef(null);
    const lastStepCount= useRef(0);
    const stepCountRef = useRef(0); // Stores latest step count
    const formatTime = (totalSeconds) => {
        // calculates the minutes hours and seconds so they are correct
        // This code was acquired from a Youtube video by BroCode
        const hours = Math.floor(totalSeconds / 3600);
        const minutes = Math.floor((totalSeconds % 3600) / 60);
        const seconds = totalSeconds % 60;
        // basic formatting
        return `${hours}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    };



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


    useEffect(() => { // this is called a hook
        let subscription;
        if (tracking) {
            // Start watching the Pedometer API
            Pedometer.isAvailableAsync().then((result) => {
                if (result) {
                    console.log("steps tracking initiated");
                    subscription = Pedometer.watchStepCount(({ steps }) => {
                        if (tracking) {
                            console.log("steps updated, " + (steps - startStepCount));
                            setStepCount(steps - startStepCount);  // Update step count
                            stepCountRef.current = steps - startStepCount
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



    const startTracking = async () => {
        setTime(0);
        setTracking(true);
        setDistanceCovered(0);
        setStartStepCount(stepCount);  // Store the initial step count
        setStepCount(0);
        startTimeRef.current = Date.now();
        intervalRef.current = setInterval(() => {
            setTime(Math.floor((Date.now() - startTimeRef.current) / 1000)); // intervalRef updates the time every second (the 1000 is every 1 second)
        }, 1000);
        let permissiongranted =  await requestLocationPermission();
        console.log('Started Tracking');
        setStartButtonVisible(false);
        setStopButtonVisible(true);
        if (!permissiongranted) {
            console.log('Permission to access location was denied');
            return;
        }
        const sub = await Location.watchPositionAsync( {accuracy: Location.Accuracy.BestForNavigation, distanceInterval : 10}, handleGpsInfo);
        setSubscription(sub)
    };

    const handleGpsInfo = (position) => {
        console.log('GPS info called');
        if (position.coords.accuracy < 70){
            if (lastLongitude.current !== null && lastLatitude.current !== null) {
                console.log("distance being gathered");
                let distance = getDistance(lastLatitude.current, lastLongitude.current, position.coords.latitude, position.coords.longitude);
                if (( stepCountRef.current - lastStepCount.current) > distance * 0.5){ // if location update says 30m , at least 30 steps must be required
                    setDistanceCovered((prevDistance) => prevDistance + distance);
                    lastLongitude.current = position.coords.longitude;
                    lastLatitude.current = position.coords.latitude;
                    lastStepCount.current = stepCountRef.current;
                }else{
                    console.log("stepcount shows " + stepCount);
                    console.log("last steps is " + lastStepCount.current);
                    console.log("distance calculation ignored, steps were " + (stepCountRef.current - lastStepCount.current) + "distance was " + distance);
                }
            }else{
                lastLongitude.current = position.coords.longitude;
                lastLatitude.current = position.coords.latitude;
                console.log("distance calculation ignored, last lat and long were null");
            }

        }else{
            console.log("distance calculation ignored, accuracy was " + position.coords.accuracy);
        }

    }


    const stopTracking = async () => { // this is called when stop button is pressed
        setStopButtonVisible(false);
        setStartButtonVisible(true);
        setTracking(false);
        subscription.remove()     // stop watching position using geolocation
        setSubscription(null); // reset the value of subscription
        lastLongitude.current = null; // reset the coordinates
        lastLatitude.current = null;
        clearInterval(intervalRef.current);
        intervalRef.current = null;

    };

    // This is to prevent memory leaks
    // Example: Imagine you never take out the bins and leave the bags, eventually cause smell and mess
    // makes it hard to move etc. Memory leaks build up and make program not work/crash overtime
    // I got this from Stackoverflow however the code written is my own doing
    // (this solved the whole timer wouldn't stop issue I had previously
    useEffect(() => {
        return () => {
            if (intervalRef.current) {
                clearInterval(intervalRef.current);
            }
        };
    }, []);


    const getDistance = (lat1, lon1, lat2, lon2) => { // Haversine distance formula from  https://stackoverflow.com/questions/27928/calculate-distance-between-two-latitude-longitude-points-haversine-formula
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
            <SafeAreaView style={styles.safeArea}>
                <View style={styles.header}>
                    <Text style={styles.text}>Fitness App</Text>
                </View>

                <View style={styles.middle}>
                    {startButtonVisible && (
                        <TouchableOpacity id="startbutton" style={styles.startStopButton} onPress={startTracking}>
                            <Text style={styles.buttonText}>Start</Text>
                        </TouchableOpacity>
                    )}

                    {stopButtonVisible && (
                        <TouchableOpacity id="stopbutton" style={styles.startStopButton} onPress={stopTracking}>
                            <Text style={styles.buttonText}>Stop</Text>
                        </TouchableOpacity>
                    )}
                </View>

                <View style={styles.runInfo}>
                    <Text style={styles.text}>Distance is {Math.round(distanceCovered)?.toString()}m</Text>
                    <Text style={styles.text} >Steps Taken: {stepCount}</Text>
                    <Text style={styles.text}>{formatTime(time)}</Text>
                </View>

            </SafeAreaView>

        </View>
    );
}

export default run;

const styles = StyleSheet.create({
    safeArea:{
        flex:1,
    },

    container: {
        flex: 1,
        backgroundColor: '#fff',
        alignItems: 'center',
        fontSize: 24,
        fontWeight: "bold",
    },
    header: {
        flex: 1,
        backgroundColor: '#fff',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: 24,
        fontWeight: "bold",
    },
    middle : {
        flex: 2,
        backgroundColor: '#fff',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: 24,
        fontWeight: "bold",
    },

    runinfo: {
        flex: 2,
        backgroundColor: '#frff',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: 24,
        fontWeight: "bold",
    },

    text: {
        color: "dodgerblue",
        fontSize: 24,
        fontWeight: "bold",
        alignItems: 'center',

    },
    buttonText: {
        color: "white",
        fontSize: 20,
    },
    startStopButton: {
        width: 150,
        height: 45,
        justifyContent: "center",
        alignItems: "center",
        borderRadius: 15, // Round button if wanted
        backgroundColor: "#0b5edc", // navy-ish
    }


});