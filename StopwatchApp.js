import React, { useState, useEffect, useRef } from "react";
import { StyleSheet, SafeAreaView, Text, TouchableOpacity } from "react-native";

export default function App() {
  // Variable declarations
  const [buttonText, setButtonText] = useState("Start");
  const [time, setTime] = useState(0);
  // useRef allows for the variables to be updated without re-running the whole program
  const intervalRef = useRef(null);
  const startTimeRef = useRef(null);

  const formatTime = (totalSeconds) => {
    // calculates the minutes hours and seconds so they are correct
    // This code was acquired from a Youtube video by BroCode
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    // basic formatting
    return `${hours}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  };

  const handleButtonPress = () => {
    // Starts
    if (buttonText === "Start") {
      setButtonText("End");
      startTimeRef.current = Date.now();
      // intervalRef updates the time every second (the 1000 is every 1 second)
      intervalRef.current = setInterval(() => {
        setTime(Math.floor((Date.now() - startTimeRef.current) / 1000));
      }, 1000);
    } else {
      // Stops
      setButtonText("Start");
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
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

  return (
      // General display of my own button
      <SafeAreaView style={styles.container}>
        <TouchableOpacity onPress={handleButtonPress} style={styles.roundButton1}>
          <Text style={styles.buttonText}>{buttonText}</Text>
        </TouchableOpacity>
        {/*Displays the timer*/}
        <Text style={styles.timerText}>{formatTime(time)}</Text>
      </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#6D297C", // purple
    justifyContent: "center",
    alignItems: "center",
  },
  roundButton1: {
    width: 100,
    height: 100,
    justifyContent: "center",
    alignItems: "center",
    padding: 10,
    borderRadius: 100, // Round button if wanted
    backgroundColor: "#280f64", // navy-ish
    marginTop: 20,
  },
  buttonText: {
    color: "dodgerblue",
    fontWeight: "bold",
    fontSize: 16,
  },
  timerText: { // This is my current setup for the timer change as appropriate
    color: "dodgerblue",
    fontSize: 24,
    fontWeight: "bold",
  },
});
