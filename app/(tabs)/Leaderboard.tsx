import {View, Text, Animated, StyleSheet, Button, SafeAreaView, Dimensions, TouchableOpacity, Image} from 'react-native'
import React, { useRef, useEffect } from "react";
import Svg, {Path, Rect} from 'react-native-svg';
import ScrollView = Animated.ScrollView;


/*  Used for scaling image */

const { width } = Dimensions.get("window");
const imgWidth = width * 0.95;




const ProgressBar = ({progress}) => {
    const animatedWidth = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        Animated.timing(animatedWidth, {
            toValue: progress, // Progress value (0 to 100)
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
    const [progress, setProgress] = React.useState(0);

    return (
        <SafeAreaView style={styles.app}>

            <Text style={styles.MT}>Stats</Text>
            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerClassName="pb-32 px-7"
            >
            <Text style={styles.GT}>Progress Towards Weekly Goal: </Text>
            <ProgressBar progress={progress}/>

            <Text style={styles.LT}>Leaderboard Screen</Text>

            <TouchableOpacity activeOpacity = { .5 } onPress={() => navigation.navigate('longestRunTW')}>
                <Image source={require('../../assets/images/LongRTW.png')} style = {styles.ImagesStyle} />
            </TouchableOpacity>

            <TouchableOpacity activeOpacity = { .5 } onPress={() => navigation.navigate('Weekly Distance')}>
                <Image source={require('../../assets/images/DCTW.png')} style = {styles.ImagesStyle} />
            </TouchableOpacity>

            <TouchableOpacity activeOpacity = { .5 } onPress={() => navigation.navigate('DistanceAllTime')}>
                <Image source={require('../../assets/images/MGC.png')} style = {styles.ImagesStyle} />
            </TouchableOpacity>
            </ScrollView>
        </SafeAreaView>
    );
}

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
        opacity: 10,
        borderWidth: 2, // Ensure the border is visible
        borderRadius: 10,
        marginTop: 15,
    },
    MT : {
        fontSize: 35,
        color: '#0F0B90',
        fontWeight: "bold",
        textAlign: "center",
        margin: 10,
        marginBottom: 15,
    },
    LT : {
        fontSize: 30,
        color: '#0F0B90',
        fontWeight: "bold",
        textAlign: "center",
        margin:10,
        marginBottom: 20,
    },
    GT : {
        fontSize: 20,
        color: '#0F0B90',
        fontWeight: "bold",
        textAlign: "center",

    }

});

export default LeaderboardScreen;

