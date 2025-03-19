import React, { createContext, useState } from "react";

// Create Context
export const GlobalContext = createContext();

export const GlobalProvider = ({ children }) => {
    const [Units, setUnits] = useState("km");  // Example global variable
    const [Mode, setMode] = useState("Light");
    const [NotificationsEnabled, setNotifications] = useState(true);  // Initialize state

    return (
        <GlobalContext.Provider value={{ Units, setUnits, Mode, setMode, NotificationsEnabled, setNotifications }}>
            {children}
        </GlobalContext.Provider>
    );
};