import { StatusBar } from 'expo-status-bar';
import {Alert, Button, StyleSheet, View, Text, TouchableOpacity, SafeAreaView, Image, Dimensions} from 'react-native';
import React, {useRef, useState, useEffect, useContext} from 'react';
import * as Location from 'expo-location';
import { Pedometer } from 'expo-sensors';
import {GlobalContext} from "../GlobalContext";
import MapView, {Polyline, Marker} from 'react-native-maps';
import haversine from 'haversine-distance'

import {router} from "expo-router";

const { width } = Dimensions.get("window");

const imgWidth = width * 0.75;
const imgHeight = imgWidth * (5/6);

const Run = () => {
    const { Units, setUnits, lightDarkMode, Mode, setMode, NotificationsEnabled, setNotifications, username, setDatabaseChanged} = useContext(GlobalContext);
    // use state reloads the ui when changed, use ref doesn't.
    const [routeCoordinates, setRouteCoordinates] = useState([]); // keeps
    const [tracking, setTracking] = useState(false); // keeps track of wether user has initiated tracking. used for distance, time, steps and displaying of appropiate buttons
    const [stepCount, setStepCount] = useState(0); // used to track user step count
    const [startStepCount, setStartStepCount] = useState(0); // used to store the number of starting steps when tracking is initiated so we can display the increase
    const [distanceCovered, setDistanceCovered] = useState(0); // this is updated when we get location pings using distance += ping - lastping
    const subscription = useRef(null); // used to keep track of gps subscription to start and restart
    const lastLatitude = useRef(null); // used to keep track of last known latitude to calc distance
    const lastLongitude = useRef(null);// used to keep track of last known longitude to calc distance
    const [time, setTime] = useState(0); // time in seconds, used for stopwatch and pace calculatiosn
    const intervalRef = useRef(null); // used to start and stop the clock
    const startTimeRef = useRef(null); // time when tracking was started
    const lastStepCount= useRef(0);
    const stepCountRef = useRef(0); // Stores latest step count
    const [location, setLocation] = useState(null); // User's location
    const permissionGranted = useRef(false);
    let backgroundColor = lightDarkMode === "Dark" ? "#1f2a36" : "#fff"


    const formatTime = (totalSeconds) => {
        // calculates the minutes hours and seconds so they are correct
        // This code was acquired from a Youtube video by BroCode
        const hours = Math.floor(totalSeconds / 3600);
        const minutes = Math.floor((totalSeconds % 3600) / 60);
        const seconds = totalSeconds % 60;
        // basic formatting
        return `${hours}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    };



    const requestLocationPermission = async () => { // this is used to get location permissions from user
        let { status } = await Location.requestForegroundPermissionsAsync();
        console.log(status)
        if (status !== 'granted') {
            Alert.alert('Permission denied', 'Location permission is needed to track your run.');
            return false;
        }
        return true;
    };

    useEffect(() => {
        (async () => {
            try {
                permissionGranted.current =  await requestLocationPermission(); // get location permission
                if (!permissionGranted.current) {
                    console.log('Permission to access location was denied');
                    return;
                }
                let location = await Location.getCurrentPositionAsync({});
                setLocation(location);
            } catch (error) {
                console.log("Error getting location:", error);
            }
        })();
    }, []);


    useEffect(() => {  // used to update steps count automatically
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



    const startTracking = async () => { // called when the user initiates tracking
        setRouteCoordinates([]); // this will clear the tracked route
        setTime(0);
        setStepCount(0); // resetting of values from last run
        setDistanceCovered(0);
        setTracking(true);
        setStartStepCount(stepCount);  // Store the initial step count

        startTimeRef.current = Date.now(); // start time tracking
        intervalRef.current = setInterval(() => {
            setTime(Math.floor((Date.now() - startTimeRef.current) / 1000)); // intervalRef updates the time every second (the 1000 is every 1 second)
        }, 1000);
        console.log('Started Tracking');
        if (!permissionGranted.current) {
            console.log('Permission to access location was denied');
            return;
        }
        const sub = await Location.watchPositionAsync( {accuracy: Location.Accuracy.BestForNavigation, distanceInterval : 10}, handleGpsInfo);
        subscription.current = sub // start watching position and call handlegpsinfo when we get updates
    };

    const handleGpsInfo = (position) => {
        console.log('GPS info called');
        if (position.coords.accuracy < 70){ // if accuracy is terrible, throw this reading away
            if (lastLongitude.current !== null && lastLatitude.current !== null) { // if we have no last coordinates, such as when this is first called, throw it away and set the last coordinates
                console.log("distance being gathered");
                // Code below sets the routecoordinates to what they were, plus the new coordinates. cant just add to the list as its immutable
                    setRouteCoordinates((prevCoords) => [
                        ...prevCoords,
                        {
                            latitude: position.coords.latitude,
                            longitude: position.coords.longitude,
                        }
                    ]);
                    let distance = getDistance(lastLatitude.current, lastLongitude.current, position.coords.latitude, position.coords.longitude);
                    if ((stepCountRef.current - lastStepCount.current) > distance * 0.5) { // if location update says 30m , at least 15 steps must be required
                        setDistanceCovered((prevDistance) => prevDistance + distance); // increments the distance covered
                        lastLongitude.current = position.coords.longitude; // sets the new last long.lat coordinates for the next call
                        lastLatitude.current = position.coords.latitude;
                        lastStepCount.current = stepCountRef.current;
                    } else {
                        console.log("stepcount shows " + stepCount);
                        console.log("last steps is " + lastStepCount.current);
                        console.log("distance calculation ignored, steps were " + (stepCountRef.current - lastStepCount.current) + "distance was " + distance);
                    }
                }
            else{
                lastLongitude.current = position.coords.longitude;
                lastLatitude.current = position.coords.latitude;
                console.log("distance calculation ignored, last lat and long were null");
            }

        }else{
            console.log("distance calculation ignored, accuracy was " + position.coords.accuracy);
        }

    }


    const stopTracking = async () => { // this is called when stop button is pressed
        setTracking(false);
        subscription.current.remove()     // stop watching position using geolocation
        subscription.current = null; // reset the value of subscription
        lastLongitude.current = null; // reset the coordinates
        lastLatitude.current = null;
        clearInterval(intervalRef.current); // stop tracking time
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

    function getDisplayDistance(){ // takes in a distance in m and returns a display, either X Miles or X KM
        if (Units == "miles"){
            return (distanceCovered / 1609).toFixed(2).toString() + " Miles";
        }
        if (Units == "km"){
            return (distanceCovered / 1000).toFixed(2).toString() + "KM";
        }
    }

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

    function saveRun(){
        if(tracking){
            Alert.alert("Error", "Please stop your run first");
            return;
        }
        // r usenrame, avg speed, distance, date, time
        let avgSpeed = distanceCovered / time * 3.6; // multiply by 3.6 to go from m/s to km/h
        let date = new Date();
        let dateString = date.toISOString().split('T')[0];
        console.log("average speed is" + avgSpeed);
        fetch('https://devweb2024.cis.strath.ac.uk/~rnb22142/other_queries.php', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
            },
            body: `username=${encodeURIComponent(username)}&avgSpeed=${encodeURIComponent(avgSpeed)}&date=${encodeURIComponent(dateString)}&distance=${encodeURIComponent(distanceCovered)}&time=${encodeURIComponent(time)}&action=insertRun`
        })
            .then(r => r.text())
            .then(data =>{
                console.log(data);
                if(data === "TrueTrueTrue"){
                    Alert.alert("Success", "Run saved successfully");
                    setDatabaseChanged(true); // set the databsechanged variable so displayed rows are updated in home page
                }else{
                    Alert.alert("Error", "Error saving run. Please try again.")
                }
            });
    };





    function getAveragePace() {
        // we have time in seconds
        // we have distance in m
        let minsPace = 0;
        let secsPace = 0;
        let distance = 0;
        if (Units == "miles"){
            distance = distanceCovered / 1609;
        }
        if (Units == "km"){
            distance = distanceCovered / 1000;
        }
        let timeInMins = time / 60;
        if (distance < 0.01){
            return "00:00"
        }
        let pace = timeInMins / distance ; // pace = time / distance gives u mins per km
        secsPace = pace % 1 * 60;
        if(pace > 1){
            minsPace = pace // 1;
        } // then convert to mins and seconds
        if (minsPace > 60){
            return " : "
        }
        return Math.round(minsPace) + " : " + ( Math.round(secsPace) <= 9 ? '0' : '') + Math.round(secsPace);
        // the conditional in the middle is to make sure the seconds are displayed with 00 e.g. to avoid 5:9 when it should be 5:09
        //ignoring if pace is slower than 60 mins per km or distance less 10m
        // test

    }

    return (

        <View style={[styles.container, { backgroundColor: backgroundColor }]}>
            <SafeAreaView style={styles.header}>
                <View style={styles.header}>
                    <Text style={styles.text}>Fitness App</Text>
                </View>
                <MapView
                    style={styles.mapStyle}
                    showsUserLocation={true} // generates marker
                    followsUserLocation={tracking} // tracks the user once run has started
                    initialRegion={location ? { // Use location or if none just show the map (if location then {} else : null)
                        latitude: location.coords.latitude,
                        longitude: location.coords.longitude,
                        latitudeDelta: 0.012, //These are for zooming in and out, these are most commonly used defualt values
                        longitudeDelta: 0.011,
                    } : null}

                >
                    <Polyline
                        coordinates={routeCoordinates}
                        strokeColor="#007bff"
                        strokeWidth={4}
                    />
                </MapView>

                <View style={styles.middle}>
                    {!tracking && ( // if tracking is true, rest of the statement isn't evaluated so button won't display
                        <TouchableOpacity id="startbutton" style={styles.startStopButton} onPress={startTracking}>
                            <Text style={styles.buttonText}>Start</Text>
                        </TouchableOpacity>
                    )}

                    {tracking && ( // if tracking is false, rest of the statement isn't evaluated so button won't display
                        <TouchableOpacity id="stopbutton" style={styles.startStopButton} onPress={stopTracking}>
                            <Text style={styles.buttonText}>Stop</Text>
                        </TouchableOpacity>
                    )}
                    <TouchableOpacity id="saveButton" style={styles.startStopButton} onPress={saveRun}>
                        <Text style={styles.buttonText}>Save</Text>
                    </TouchableOpacity>
                </View>

                <View style={styles.row}>
                    <Text style={styles.text}>Min/{Units}{"\n"}{getAveragePace()}{"\n"}</Text>
                    <Text style={styles.text}>Distance{"\n"}{getDisplayDistance()}</Text>
                </View>
                <View style={styles.row}>
                    <Text style={styles.text} >Steps{"\n"}{stepCount}</Text>
                    <Text style={styles.text}>Running Time {"\n"}{formatTime(time)}</Text>
                </View>

            </SafeAreaView>

        </View>
    );
}

export default Run;

const styles = StyleSheet.create({
    safeArea:{
        flex:1,
    },

    container: {
        flex: 1,
        alignItems: 'center',
        fontSize: 24,
        fontWeight: "bold",
    },
    header: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: 24,
        fontWeight: "bold",
    },
    middle : {
        flex: 4,
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: 24,
        fontWeight: "bold",
        gap: 10,
    },

    row: {
        backgroundColor: '#frff',
        fontSize: 24,
        fontWeight: "bold",
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: 20,
        marginBottom: 12,
    },


    text: {
        color: "dodgerblue",
        fontSize: 24,
        fontWeight: "bold",
        alignItems: 'center',
        width: '48%',
        textAlign: 'center',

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
        borderRadius: 15,
        backgroundColor: "#0b5edc",
    },
    mapStyle: {
        width: imgWidth,
        height: imgHeight,
        opacity: 10,
        borderRadius: 15,
        marginTop: 15,
        margin: "auto",
    },

});