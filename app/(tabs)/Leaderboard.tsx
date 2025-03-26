import { View, Text, Animated, StyleSheet, SafeAreaView, Dimensions, TouchableOpacity, Image, ScrollView } from 'react-native';
import React, { useRef, useEffect, useState } from "react";
import { getLeaderBoard } from '../tables/allTable';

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
    const [progress, setProgress] = useState(40);
    const [data, setData] = useState([]);
    const [loaded, setLoaded] = useState(false);

    // load data before opening tables, dont have to wait for load
    useEffect(() => {
        getLeaderBoard(setData, setLoaded, "week");
    }, []);
    useEffect(() => {
        getLeaderBoard(setData, setLoaded, "allTime");
    }, []);


    return (
        <SafeAreaView style={styles.app}>
            <Text style={styles.MT}>Stats</Text>
            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ paddingBottom: 32, paddingHorizontal: 7 }} // Fixed
            >
                <Text style={styles.GT}>Progress Towards Weekly Goal:</Text>
                <ProgressBar progress={progress} />

                <Text style={styles.subTitle}>Weekly</Text>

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

                <Text style={styles.subTitle}>All Time</Text>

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
        opacity: 1, // Fixed opacity issue
        borderWidth: 2,
        borderRadius: 10,
        marginTop: 15,
    },
    MT: {
        fontSize: 35,
        color: '#0F0B90',
        fontWeight: "bold",
        textAlign: "center",
        margin: 10,
        marginBottom: 15,
    },
    GT: {
        fontSize: 20,
        color: '#0F0B90',
        fontWeight: "bold",
        textAlign: "center",
    },
    subTitle: {
        fontSize: 25,
        color: '#0F0B90',
        fontWeight: "bold",
        textAlign: "center",
        textDecorationLine: 'underline',
        marginTop: 20,
    },
});

export default LeaderboardScreen;

