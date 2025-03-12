import { StatusBar } from 'expo-status-bar';
import { Alert, Button, StyleSheet, View, Text, TouchableOpacity, SafeAreaView } from 'react-native';
import React, { useRef, useState, useEffect } from 'react';
import * as Location from 'expo-location';
import { Pedometer } from 'expo-sensors';

const run = () => {
    const [buttonText, setButtonText] = useState('START');
    const [distance, setDistance] = useState(0);
    const [tracking, setTracking] = useState(false);
    const [stepCount, setStepCount] = useState(0);
    const [startStepCount, setStartStepCount] = useState(0);
    const stride_length = 0.762;
    const [startButtonVisible, setStartButtonVisible] = useState(true);
    const [stopButtonVisible, setStopButtonVisible] = useState(false);
    const [distanceCovered, setDistanceCovered] = useState(0);
    const [subscription, setSubscription] = useState(null);
    const watchID = useRef(null);
    const lastLatitude = useRef(null);
    const lastLongitude = useRef(null);
    // Variable declarations
    const [time, setTime] = useState(0);
    // useRef allows for the variables to be updated without re-running the whole program
    const intervalRef = useRef(null);
    const startTimeRef = useRef(null);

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
        console.log("use effect called")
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



    const startTracking = async () => {
        setTime(0);
        startTimeRef.current = Date.now();
        // intervalRef updates the time every second (the 1000 is every 1 second)
        intervalRef.current = setInterval(() => {
            setTime(Math.floor((Date.now() - startTimeRef.current) / 1000));
        }, 1000);
        let permissiongranted =  await requestLocationPermission();
        if (tracking) {
            // When stopping, calculate final distance and send data
            setButtonText('START');  // Change button text to START
        } else {
            // When starting, reset step count and distance
            setStartStepCount(stepCount);  // Store the initial step count
            setStepCount(0);  // Reset step count
        }
        setTracking(!tracking);  // Toggle tracking state
        console.log('Started Tracking');
        setStartButtonVisible(false);
        setStopButtonVisible(true);

        setDistanceCovered(0);
        // Start watching the position
        if (!permissiongranted) {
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


    const stopTracking = async () => { // this is called when stop button is pressed
        setStopButtonVisible(false);
        setStartButtonVisible(true);
        subscription.remove()     // stop watching position using geolocation
        setSubscription(null); // reset the value of subscription
        setDistanceCovered(0); // reset the distance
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
            <SafeAreaView >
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
                    <Text style={styles.text}>Distance is {distanceCovered?.toString()}m</Text>
                    <Text style={styles.text} >Steps Taken: {stepCount}</Text>
                    <Text style={styles.text}>{formatTime(time)}</Text>
                </View>

            </SafeAreaView>

        </View>
    );
}
export default run;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        alignItems: 'center',
        fontSize: 24,
        fontWeight: "bold",
    },
    header: {
        flex: 2,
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
    },
    buttonText: {
        color: "white",
    },
    startStopButton: {
        width: 100,
        height: 30,
        justifyContent: "center",
        alignItems: "center",
        borderRadius: 10, // Round button if wanted
        backgroundColor: "#0b5edc", // navy-ish
        marginTop: 20,
    }


});