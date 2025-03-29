import {View, Text, SafeAreaView, StyleSheet, TouchableOpacity, DevSettings, TextInput, Alert} from 'react-native'
import React, {useContext, useEffect, useState} from 'react'
import ToggleSwitch from 'toggle-switch-react-native'
import {GlobalContext, GlobalProvider} from "../GlobalContext";
import { router } from 'expo-router';
import AsyncStorage from "@react-native-async-storage/async-storage";

const Settings = () => {
    const { Units, setUnits, lightDarkMode, setLightDarkMode, NotificationsEnabled, setNotifications, setUsername, username, setUsernameState, weeklyGoal, setWeeklyGoal} = useContext(GlobalContext);
    const [WeeklyGoalInput, SetWeeklyGoalInput] = useState(weeklyGoal); // keeps
    let backgroundColor = lightDarkMode === "Dark" ? "#1f2a36" : "#fff"

    const logout = async () => {
        console.log('logout');
        await AsyncStorage.removeItem("username");
        await setUsername(); // if logout button is pressed set async stored username to ""  (this is just the cached username, database will be used to store usernames)
        console.log(username);
        const allKeys = await AsyncStorage.getAllKeys();
        console.log("All keys after clearing:", allKeys);
        DevSettings.reload();
    };

    const StringToNumber = (string) => {
        if(parseInt(string) <= 0 || isNaN(parseInt(string)) || parseInt(string) > 500) return false;
        return parseInt(string);
    }




    return (
        <SafeAreaView style={[styles.container, {backgroundColor: backgroundColor}]}>

            <View style={styles.switches}>
                <Text style={styles.text}>KM</Text>
                <ToggleSwitch
                    isOn={Units === "miles"}
                    onColor="blue"
                    offColor="green"
                    labelStyle={{ color: "black", fontWeight: "900" }}
                    size="large"
                    onToggle={isOn => isOn ?  setUnits("miles") : setUnits("km")}
                />
                <Text style={styles.text}> Miles</Text>
            </View>

            <View style={styles.switches}>
                <Text style={styles.text}>Light Mode</Text>
                <ToggleSwitch
                    isOn={lightDarkMode === "Dark"}
                    onColor="blue"
                    offColor="green"
                    labelStyle={{ color: "black", fontWeight: "900" }}
                    size="large"
                    onToggle={isOn => isOn ?  setLightDarkMode("Dark") : setLightDarkMode("Light")}
                />
                <Text style={styles.text}>Dark Mode</Text>
            </View>

            <View style={styles.switches}>
                <Text style={styles.text}>Notifications On</Text>
                <ToggleSwitch
                    isOn={NotificationsEnabled === "false"}
                    onColor="blue"
                    offColor="green"
                    labelStyle={{ color: "black", fontWeight: "900" }}
                    size="large"
                    onToggle={isOn => isOn ?  setNotifications("false") : setNotifications("true")}
                />
                <Text style={styles.text}>Notifications Off</Text>
            </View>

            <Text style={styles.text}>Weekly Goal</Text>
            <TextInput
                style={styles.input}
                placeholder="Weekly Goal"
                value={WeeklyGoalInput}
                onChangeText={(input) => SetWeeklyGoalInput(input)}
                onEndEditing={({ nativeEvent }) => {
                    const input = nativeEvent.text;
                    if (StringToNumber(input)) {
                        setWeeklyGoal(input);
                    } else {
                        Alert.alert("Weekly goal must be a number between 1 and 500.");
                    }
                }}
                placeholderTextColor="#888"
            />
            <Text style={styles.text}>{Units}</Text>

            <TouchableOpacity id="Logout" style={styles.logoutButton} onPress={logout}>
                <Text style={styles.buttonText}>Logout</Text>
            </TouchableOpacity>

        </SafeAreaView>

    )
}
export default Settings;
const styles = StyleSheet.create({
        safeArea:{
            flex:1,
        },

        switches :{
          flexDirection : 'row',
          alignItems: 'center',
            gap : 10
        },

        container: {
            flex: 1,
            alignItems: 'center',
            fontSize: 24,
            fontWeight: "bold",
            gap : 20,
            justifyContent: 'center',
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
            flex: 4,
            backgroundColor: '#fff',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 24,
            fontWeight: "bold",
        },

        runinfo: {
            flex: 4,
            backgroundColor: '#frff',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 24,
            fontWeight: "bold",
        },

        text: {
            color: "dodgerblue",
            fontSize: 14,
            fontWeight: "bold",
            alignItems: 'center',

        },
        buttonText: {
            color: "white",
            fontSize: 20,
        },


        logoutButton : {
            width: 150,
            height: 45,
            justifyContent: "center",
            alignItems: "center",
            borderRadius: 15, // Round button if wanted
            backgroundColor: "#0b5edc", // navy-ish
        },
    input: {
        height:50,
        padding:5,
        backgroundColor: "lightgrey",
        borderRadius: 15,
        marginBottom:20,
        width:60,
        color:'black',
    }


});


