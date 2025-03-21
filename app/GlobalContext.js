import React, { createContext, useState } from "react";
console.log("GlobalProvider mounted");
// Create Context
export const GlobalContext = createContext();

export const GlobalProvider = ({ children }) => {
    const [Units, setUnits] = useState("km");  // Example global variable
    const [Mode, setMode] = useState("Light");
    const [NotificationsEnabled, setNotifications] = useState(true);  // Initialize state
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    return (
        <GlobalContext.Provider value={{ Units, setUnits, Mode, setMode, NotificationsEnabled, setNotifications, username, setUsername, password, setPassword }}>
            {children}
        </GlobalContext.Provider>
    );
};

