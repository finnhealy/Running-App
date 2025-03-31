import {View, Text, SafeAreaView, StyleSheet, FlatList, Item, TouchableOpacity, Share, Alert} from 'react-native'
import React, {useContext, useEffect, useState} from 'react'
import {GlobalContext} from "../GlobalContext";
import { FontAwesome5, FontAwesome6 } from '@expo/vector-icons';
import * as Location from "expo-location";


const Home = () => {
    const { Units, setUnits, Mode, setMode, NotificationsEnabled, setNotifications, username, databaseChanged, setDatabaseChanged, lightDarkMode} = useContext(GlobalContext);
    const [runs, setRuns] = useState([]);
    let backgroundColor = lightDarkMode === "Dark" ? "#1f2a36" : "#fff"


    const getRuns = async () => {
        const response = await fetch('https://devweb2024.cis.strath.ac.uk/~kkb22156/GetRuns.php', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
            },
            body: `username=${encodeURIComponent(username)}&action=getRuns`
        }) // this function sends a request to the php page to get the runs from the database which are displayed using renderrun and run functions
        const text = await response.text();
        console.log('Raw response:', text);

        try {
            const data = JSON.parse(text);
            setRuns(data);
        } catch (err) {
            console.log("JSON parse error:", err);
        }
    }

    const fetchData = async () => {
        try {
            console.log("Home: username is ", username);
            await getRuns(); // this is called when page is first loaded, or the database changed value is set to true
        } catch (error) {
            console.log("Error getting runs:", error);
        }
    };

    useEffect(() => { //  useEffect calls this when the user logs in
        if (!username) {
            console.log("Home: waiting for username...");
            return;
        }
        fetchData();
    }, [username]);

    useEffect(() => { // this depends on the database changed variable which is set when a run is deleted or inserted, causing the query to update
        console.log("database changed detected re fetching data")
        if (databaseChanged) {
            fetchData();
            setDatabaseChanged(false);
        }
    }, [databaseChanged]);

    return (
        <SafeAreaView style={[styles.page, { backgroundColor: backgroundColor }]}>
            <Text style={styles.header}>Your Runs</Text>
            <View style={styles.container}>
                <FlatList
                    data={runs}
                    renderItem={renderRun}
                    keyExtractor={run => run.runID}
                />
            </View>
        </SafeAreaView>

    );

}
export default Home;

const initiateShare = async (distance, time, date, avgSpeed) => {
    try{
        const result = await Share.share({
            message : `Check out my run! I ran ${distance}KM in a time of ${formatTime(time)} on ${date} giving me an average speed of ${avgSpeed}KM/H`,
            title : 'My run summary'
        })
    }catch(error){
        Alert.alert(error);
    }
}

const Run = ({distance, avgSpeed, date, time, runID}) => {
    const {
        Units,
        setUnits,
        Mode,
        setMode,
        NotificationsEnabled,
        setNotifications,lightDarkMode,
        username, setDatabaseChanged
    } = useContext(GlobalContext);
    let runBackgroundColor = lightDarkMode === "Dark" ? "#2c3e50" : "#f5f5f5";


    const initiateTrash = async (runID) => {
        try{
            await fetch('https://devweb2024.cis.strath.ac.uk/~rnb22142/other_queries.php', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded',
                },
                body: `runId=${encodeURIComponent(runID)}&action=deleteRun`
            }) // this is used to delete a run if the user clicks the trash icon
                .then(r => r.text())
                .then(data =>{
                    console.log(data);
                    console.log(runID); // TrueTrueTrue is returned as this is effectivley 3 queries, avg speed and distance is auto updated on deletion of run
                    if(data === "TrueTrueTrue"){
                        Alert.alert("Success", "Run deleted successfully");
                    }else{
                        Alert.alert("Error", "Error deleting run. Please try again.")
                    }
                });
        }catch(error){
            console.log(error);
        }
        setDatabaseChanged(true);
    }

    if (Units === "miles") {
        distance = (distance / 1609).toFixed(2);
        avgSpeed = (avgSpeed * 1000 / 1609).toFixed(2);
    } else { // this changes the units and speed displayed for each run depending on the units the user sets in settings
        distance = (distance / 1000).toFixed(2);
        avgSpeed = avgSpeed.toFixed(2);
    }
    return (
        <View style={[styles.run, {backgroundColor : runBackgroundColor}]}>
            <FontAwesome5 name="running" size={40} color="dodgerblue"/>
            <Text style={styles.Text}>{distance}{Units} Run</Text>
            <Text style={styles.Text}>{avgSpeed}{Units}/H - Date : {date} - Time : {formatTime(time)}</Text>
            <TouchableOpacity onPress={() => {
                initiateShare(distance, time, date, avgSpeed)
            }}>
                <FontAwesome5 name="share" size={40} color="dodgerblue"/>
            </TouchableOpacity>

                <TouchableOpacity onPress={() => {
                    initiateTrash(runID)
                }}>
                    <FontAwesome6 name="trash" size={40} color="dodgerblue"/>
                </TouchableOpacity>

        </View>
    );

}




const formatTime = (totalSeconds) => {
    // calculates the minutes hours and seconds so they are correct
    // This code was acquired from a Youtube video by BroCode
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    // basic formatting
    return `${hours}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
};


const renderRun = ({ item }) => {
    return (
        <Run
            distance={item.distance}
            avgSpeed={item.avgSpeed}
            date={item.date}
            time={item.time}
            runID={item.runID}
        />
    );
};

const styles = StyleSheet.create({
    run : {
        padding : 20,
        marginHorizontal: 10,
        marginVertical : 10,
        borderRadius : 15,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    Text : {
        color: "dodgerblue",
        fontSize: 12,
        fontWeight: "bold",
        marginTop:3,
        marginBottom :3,
    },
    container : {
        marginTop:30,
    },
    page : {
        flex : 1,
        backgroundColor : "white",
    },
    header: {
        color: "dodgerblue",
        fontSize: 24,
        fontWeight: "bold",
        alignItems: 'center',
        textAlign: 'center',

    },
})