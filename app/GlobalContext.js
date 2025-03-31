import React, {createContext, useEffect, useState} from "react";
import AsyncStorage from '@react-native-async-storage/async-storage';
console.log("GlobalProvider mounted");
// Create Context
export const GlobalContext = createContext();

export const GlobalProvider = ({ children }) => {
    const [Units, setUnitsState] = useState("km");  // global variables
    const [Mode, setMode] = useState("Light");
    const [NotificationsEnabled, setNotificationsState] = useState("true");  // Initialize state
    const [username, setUsernameState] = useState("");
    const [password, setPassword] = useState("");
    const [lightDarkMode, setLightDarkModeState] = useState("Light");
    const [weeklyGoal, setWeeklyGoalState] = useState("10"); // initial goal of 10km a week
    const [databaseChanged, setDatabaseChanged] = useState(false);
    const [weeklyData, setWeeklyData] = useState([]);
    const [lifetimeData, setLifetimeData] = useState([]);
    const [weeklyLoaded, setWeeklyLoaded] = useState(false);
    const [lifetimeLoaded, setLifetimeLoaded] = useState(false);

    const setUnits = async (units) => { // these are setters to be accessed from other files
        try { // they effectively set the state variables and also store in aysncStorage ( reacts version of local storage)
            setUnitsState(units);
            await AsyncStorage.setItem('units', units);
        } catch (e) {
            console.log("Error saving units:", e);
        }
    };

    const setWeeklyGoal = async (goal) => {
        console.log("weekly goal has been set to" + goal);
        try {
            setWeeklyGoalState(goal);
            await AsyncStorage.setItem('weeklygoal', goal);
        } catch (e) {
            console.log("Error saving weekly goal:", e);
        }
    }

    const setUsername = async (username) => {
        console.log("username has been set to" + username);
        try {
            if(username){
                setUsernameState(username);
                await AsyncStorage.setItem('username', username);
            }

        } catch (e) {
            console.log("Error saving username:", e);
        }
    };

    const setLightDarkMode = async (mode) => {
        console.log("setting mode to " + mode)
        try {
            setLightDarkModeState(mode);
            await AsyncStorage.setItem('lightDarkMode', mode);
        } catch (e) {
            console.log("Error saving username:", e);
        }
    }

    const setNotifications = async (notifications) => {
        try {
            setNotificationsState(notifications);
            await AsyncStorage.setItem('notifications', notifications);
        } catch (e) {
            console.log("Error saving username:", e);
        }
    }


    useEffect(() => { // this runs on page load, tries to load all items from aysncStorage
        const loadData = async () => {
            try {
                const units = await AsyncStorage.getItem("units");
                const username = await AsyncStorage.getItem("username");
                const lightDarkMode = await AsyncStorage.getItem("lightDarkMode");
                const notifications = await AsyncStorage.getItem("notifications");
                const weeklygoal = await AsyncStorage.getItem("weeklygoal");

                if(units) setUnitsState(units);
                if(username)setUsernameState(username);
                if(lightDarkMode)setLightDarkModeState(lightDarkMode);
                if(notifications)setNotificationsState(notifications);
                if(weeklygoal)setWeeklyGoalState(weeklygoal);
            } catch (e) {
                console.log("Error loading units:", e);
            }
        };
        loadData();
    }, []);

    return (
        <GlobalContext.Provider value={{ Units, setUnits, Mode, setMode, NotificationsEnabled, setNotifications, username, setUsername, setUsernameState,  password, setPassword, lightDarkMode, setLightDarkMode, weeklyGoal, setWeeklyGoal, databaseChanged, setDatabaseChanged, setWeeklyData, setLifetimeData, weeklyData, lifetimeData, weeklyLoaded, setWeeklyLoaded, lifetimeLoaded,  setLifetimeLoaded}}>
            {children}
        </GlobalContext.Provider>
    );
};

