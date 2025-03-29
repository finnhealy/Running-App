import {Redirect, router} from 'expo-router';
import React, {useContext, useRef, useState} from 'react';
import {TouchableOpacity, Text, StyleSheet, SafeAreaView, TextInput, Animated} from 'react-native';
import {GlobalContext} from "./GlobalContext";

/* This page uses the mode variable to keep track of wether the state is login or signup
The text is changed automatically based on this, and the buttons function is based on the mode also.
So only one button is used and limited text, with their function and display changing dynamically with the mode.
 */

const StartPage = () => {
  const shakeAnimation = useRef(new Animated.Value(0)).current;  // useRef ensures animation not reset across renders and 0 means theres no horizontal shift at this point
  const [switchText, setSwitchText] = useState("Don't have an account? Sign up");
  const { username, setUsername, password, setPassword} = useContext(GlobalContext); // use context just means it is shared across all files
  const [mode, setMode] = useState("Login");
  let [inputUsername, setInputUsername] = useState(""); // temp variables set when the user chanegs the text fields by entering a username and password
  let [inputPassword, setInputPassword] = useState("");

  const handleLogin = () => {
    // do login database operations
    fetch('https://devweb2024.cis.strath.ac.uk/~rnb22142/other_queries.php', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: `username=${encodeURIComponent(inputUsername)}&password=${encodeURIComponent(inputPassword)}&action=login`
    })
        .then(r => r.text())
        .then(data =>{
          console.log(data);
          if(data === "True"){
            setUsername(inputUsername)
            setPassword(inputPassword)
            inputUsername = "";
            inputPassword = "";
            router.replace('/(tabs)/Home'); // sends user to home page
          }else{
            invalidLoginRequest();
          }
        });

  };

  const invalidLoginRequest = () => {
    shake(); // shakes the text input if invalid info is entered
  }

  const shake = () => {
    Animated.sequence([
      Animated.timing(shakeAnimation, { toValue: 10, duration: 50, useNativeDriver: true }),
      Animated.timing(shakeAnimation, { toValue: -10, duration: 50, useNativeDriver: true }),
      Animated.timing(shakeAnimation, { toValue: 6, duration: 50, useNativeDriver: true }),
      Animated.timing(shakeAnimation, { toValue: -6, duration: 50, useNativeDriver: true }),
      Animated.timing(shakeAnimation, { toValue: 0, duration: 50, useNativeDriver: true }),
    ]).start(); // when shake is called these animations will run
  };

  const handleSignup = () => {
    console.log(username, password);
    // do signup database operations
    fetch('https://devweb2024.cis.strath.ac.uk/~rnb22142/other_queries.php', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: `username=${encodeURIComponent(inputUsername)}&password=${encodeURIComponent(inputPassword)}&action=signup`
    })
        .then(r => r.text())
        .then(data => {
        if(data === "True"){
          setUsername(inputUsername)
          setPassword(inputPassword)
          inputUsername = "";
          inputPassword = "";
          router.replace('/(tabs)/Home'); // sends user to home page, not implemented yet
        }else{
          console.log("signup request returned " + data);
          invalidLoginRequest();
        }
        });

  }

  const buttonPress = async () => {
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
  if(!username){ // username is loaded from globalcontext page which loads from storage, if its "" display login page
    return (
        <SafeAreaView  style={styles.container}>
          <Animated.View style={{ transform: [{ translateX: shakeAnimation }] }}> {/*Shakes the text input left and right*/}
          <TextInput
              style={styles.input}
              placeholder="Username"
              value={inputUsername}
              onChangeText={setInputUsername}
              placeholderTextColor="#888"
          />
          <TextInput
              style={styles.input}
              placeholder="Password"
              value={inputPassword}
              onChangeText={setInputPassword}
              placeholderTextColor="#888"
          />
          </Animated.View>
          <TouchableOpacity onPress={buttonPress} style={styles.loginButton}><Text style={styles.loginText}>{mode}</Text></TouchableOpacity>
          <TouchableOpacity onPress={modeSwitch}><Text style={styles.switchText}>{switchText}</Text></TouchableOpacity>

        </SafeAreaView>
    );
  }else{ // if username is set, transfer user to the app
    console.log(inputUsername)
    console.log("username is:" + username + ".");
    return <Redirect href="/Home" />;
  }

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