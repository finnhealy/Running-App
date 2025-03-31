import { View, Text, Animated, StyleSheet, SafeAreaView, Dimensions, TouchableOpacity, Image, ScrollView } from 'react-native';
import React, {useRef, useEffect, useState, useContext} from "react";
import { getLeaderBoard } from '../tables/allTable';
import {GlobalContext} from "../GlobalContext";

/* Used for scaling image */
const { width } = Dimensions.get("window");
const imgWidth = width * 0.95;

const ProgressBar = ({ progress }) => {
    const animatedWidth = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        Animated.timing(animatedWidth, {
            toValue: progress, // % of weekly goal
            duration: 1000,  // slows on load
            useNativeDriver: false,
        }).start();
    }, [progress]);

    return (
        <View style={styles.container}>
            <Animated.View style={[styles.progress, {
                width: animatedWidth.interpolate({
                    inputRange: [0, 100],
                    outputRange: ["0%", "100%"]
                })
            }]}/>
        </View>
    );
};

const LeaderboardScreen = ({ navigation }) => {
    const [progress, setProgress] = useState(0);
    const {username, weeklyGoal, Units, lightDarkMode, databaseChanged, setWeeklyData, setLifetimeData, setWeeklyLoaded, setLifetimeLoaded} = useContext(GlobalContext);
    const unitMultiplier = Units === "km" ? 1000 : 1609; // this is used to change the progress bar depending on units
    let backgroundColor = lightDarkMode === "Dark" ? "#1f2a36" : "#fff"; // color changes based on what mode the user is in
    let textColor = lightDarkMode === "Dark" ? 'dodgerblue' : '#0F0B90';



    const getWeeklyDistance = async () => {
        const response = await fetch('https://devweb2024.cis.strath.ac.uk/~kkb22156/GetRuns.php', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
            },
            body: `username=${encodeURIComponent(username)}&action=getweeklydistance`
        }) // this function sends a request to the php page to get the runs from the database which are displayed using renderrun and run functions
        const text = await response.text();

        setProgress(Math.min(100, (parseInt(text)) / (parseInt(weeklyGoal) * unitMultiplier) * 100)); // gets the percentage oof weekly goal the used has completed, max is 100
        console.log("Weekly distance in m: " + (parseInt(text)));
        console.log("weekly goal in m" + (parseInt(weeklyGoal) * unitMultiplier), "weekly goal is " + weeklyGoal + Units);
        console.log("Progress set to " + Math.min(100, (parseInt(text)) / (parseInt(weeklyGoal) * unitMultiplier) * 100));

    }
    // load data before opening tables, dont have to wait for load

    useEffect(() => {
        getWeeklyDistance(); // loads the weekly distance from the dayabase
    }, [weeklyGoal, Units, databaseChanged]);
    useEffect(() => {
        getLeaderBoard(setWeeklyData, setWeeklyLoaded, 'week');
    }, []);

    useEffect(() => {
        getLeaderBoard(setLifetimeData, setLifetimeLoaded, 'allTime');
    }, []);




    return (
        <SafeAreaView style={[styles.app, { backgroundColor : backgroundColor }]}>
            <Text style={[styles.MT, {color : textColor}]}>Stats</Text>
            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ paddingBottom: 32, paddingHorizontal: 7 }}
            >
                <Text style={[styles.GT, {color : textColor}]}>Progress Towards Weekly Goal:</Text>
                <ProgressBar progress={progress} />

                <Text style={[styles.subTitle, {color : textColor}]}>Weekly</Text>

                {/* Link to Weekly Distance */}
                <TouchableOpacity activeOpacity={0.5} onPress={() => navigation.navigate('Weekly Distance')}>
                    <Image source={require('../assets/images/DCTW.png')} style={styles.ImagesStyle} />
                </TouchableOpacity>

                {/* Link to Weekly Fastest */}
                <TouchableOpacity activeOpacity={0.5} onPress={() => navigation.navigate('Week Fastest')}>
                    <Image source={require('../assets/images/fastestW.png')} style={styles.ImagesStyle} />
                </TouchableOpacity>

                {/* Link to Weekly Longest Run */}
                <TouchableOpacity activeOpacity={0.5} onPress={() => navigation.navigate('longestRunTW')}>
                    <Image source={require('../assets/images/LongRTW.png')} style={styles.ImagesStyle} />
                </TouchableOpacity>

                <Text style={[styles.subTitle, {color : textColor}]}>All Time</Text>

                {/* Link to Distance All Time */}
                <TouchableOpacity activeOpacity={0.5} onPress={() => navigation.navigate('DistanceAllTime')}>
                    <Image source={require('../assets/images/MGC.png')} style={styles.ImagesStyle} />
                </TouchableOpacity>

                {/* Link to Fastest Runner All Time */}
                <TouchableOpacity activeOpacity={0.5} onPress={() => navigation.navigate('Fastest Feet')}>
                    <Image source={require('../assets/images/fastestAT.png')} style={styles.ImagesStyle} />
                </TouchableOpacity>
            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        width: "100%",
        height: 20,
        backgroundColor: "#e0e0e0",
        borderRadius: 10,
        overflow: "hidden",
        marginVertical: 10,
    },
    progress: {
        height: "100%",
        backgroundColor: "#3b82f6",
    },
    app: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        padding: 20,
    },
    text: {
        justifyContent: "center",
        fontSize: 24,
        color: "black",
    },
    ImagesStyle: {
        width: imgWidth,
        height: 120,
        borderColor: '#6E8491',
        opacity: 1,
        borderWidth: 2,
        borderRadius: 10,
        marginTop: 15,
    },
    MT: {
        fontSize: 35,
        fontWeight: "bold",
        textAlign: "center",
        margin: 10,
        marginBottom: 15,
    },
    GT: {
        fontSize: 20,
        fontWeight: "bold",
        textAlign: "center",
    },
    subTitle: {
        fontSize: 25,
        fontWeight: "bold",
        textAlign: "center",
        textDecorationLine: 'underline',
        marginTop: 20,
    },
});

export default LeaderboardScreen;

