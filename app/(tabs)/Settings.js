import {View, Text, SafeAreaView, StyleSheet, TouchableOpacity} from 'react-native'
import React, {useContext, useState} from 'react'
import ToggleSwitch from 'toggle-switch-react-native'
import {GlobalContext, GlobalProvider} from "../GlobalContext";

const Settings = () => {
    const { Units, setUnits, Mode, setMode, NotificationsEnabled, setNotifications } = useContext(GlobalContext);
    //const [Units, setUnits] = useState("km");  // Initialize state
    //const [Mode, setMode] = useState("Light");  // Initialize state
    //const [NotificationsEnabled, setNotifications] = useState(true);  // Initialize state


    return (
        <SafeAreaView style={styles.container}>

            <View style={styles.switches}>
                <Text>KM</Text>
                <ToggleSwitch
                    isOn={Units === "miles"}
                    onColor="blue"
                    offColor="green"
                    labelStyle={{ color: "black", fontWeight: "900" }}
                    size="large"
                    onToggle={isOn => isOn ?  setUnits("miles") : setUnits("km")}
                />
                <Text>Miles</Text>
            </View>

            <View style={styles.switches}>
                <Text>Dark Mode</Text>
                <ToggleSwitch
                    isOn={Mode === "Dark"}
                    onColor="blue"
                    offColor="green"
                    labelStyle={{ color: "black", fontWeight: "900" }}
                    size="large"
                    onToggle={isOn => isOn ?  setMode("Dark") : setMode("Light")}
                />
                <Text>Light Mode</Text>
            </View>

            <View style={styles.switches}>
                <Text>Notifications On</Text>
                <ToggleSwitch
                    isOn={!NotificationsEnabled}
                    onColor="blue"
                    offColor="green"
                    labelStyle={{ color: "black", fontWeight: "900" }}
                    size="large"
                    onToggle={isOn => isOn ?  setNotifications(false) : setNotifications(true)}
                />
                <Text>Notifications Off</Text>
            </View>

            <TouchableOpacity id="Logout" style={styles.logoutButton}>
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
            gap : '10'
        },

        container: {
            flex: 1,
            backgroundColor: '#fff',
            alignItems: 'center',
            fontSize: 24,
            fontWeight: "bold",
            gap : '20',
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
            fontSize: 24,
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
        }


});