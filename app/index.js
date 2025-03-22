import {Redirect, router} from 'expo-router';
import React, {useContext, useState} from 'react';
import {TouchableOpacity, Text, StyleSheet, SafeAreaView, TextInput} from 'react-native';
import {GlobalContext} from "./GlobalContext";

/* This page uses the mode variable to keep track of wether the state is login or signup
The text is changed automatically based on this, and the buttons function is based on the mode also.
So only one button is used and limited text, with their function and display changing dynamically with the mode.
 */

const StartPage = () => {
  const [switchText, setSwitchText] = useState("Don't have an account? Sign up");
  const { username, setUsername, password, setPassword } = useContext(GlobalContext); // use context just means it is shared across all files
  const [mode, setMode] = useState("Login");

  const handleLogin = () => {
    // do login database operations
    router.replace('/(tabs)/Home'); // sends user to hom epage
  };

  const handleSignup = () => {
    // do signup database operations
    router.replace('/(tabs)/Home');
  }

  const buttonPress = () => {
    mode === "Login" ? handleLogin() : handleSignup(); // if mode is login then login otherwise signup
  }

  const modeSwitch = () => {
    if (mode === "Login"){ // this is called when the user wants to switch the mode
      switchToSignUp();
    }else{
      switchToLogin();
    }
  }

  const switchToLogin = () => {
    setMode("Login");
    setSwitchText("Don't have an account? Sign up");
  }

  const switchToSignUp = () => {
    setMode("Sign up");
    setSwitchText("Already have an account? Log in");

  }

  return (
      <SafeAreaView  style={styles.container}>
        <TextInput
            style={styles.input}
            placeholder="Username"
            value={username}
            onChangeText={setUsername}
            placeholderTextColor="#888"
        />
        <TextInput
            style={styles.input}
            placeholder="Password"
            value={password}
            onChangeText={setPassword}
            placeholderTextColor="#888"
        />
        <TouchableOpacity onPress={buttonPress} style={styles.loginButton}><Text style={styles.loginText}>{mode}</Text></TouchableOpacity>
        <TouchableOpacity onPress={modeSwitch}><Text style={styles.switchText}>{switchText}</Text></TouchableOpacity>

      </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  loginButton: {
    width: 150,
    height: 55,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 15, // Round button if wanted
    backgroundColor: "#0b5edc", // navy-ish
  },
  loginText: {
    color : "white",
    fontSize: 25,

  },

  switchText: {
    marginTop: 15,
    color: "#0b5edc",
  },
  container : {
    flex:1,
    justifyContent: "center",
    alignItems: "center",
  },
  input: {
    height:50,
    padding:5,
    backgroundColor: "lightgrey",
    borderRadius: 15,
    marginBottom:20,
    width:225,
    color:'black',
  }
})
export default StartPage;