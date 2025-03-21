import {Redirect, router} from 'expo-router';
import React, {useContext} from 'react';
import {TouchableOpacity, Text, StyleSheet, SafeAreaView, TextInput} from 'react-native';
import {GlobalContext} from "./GlobalContext";

const StartPage = () => {

  const { username, setUsername, password, setPassword } = useContext(GlobalContext);

  const handleLogin = () => {
    router.replace('/(tabs)/Home'); // Or '/Home' if not inside (tabs)
  };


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
        <TouchableOpacity onPress={handleLogin} style={styles.loginButton}><Text style={styles.loginText}>Login</Text></TouchableOpacity>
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