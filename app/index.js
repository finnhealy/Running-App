import {Redirect, router} from 'expo-router';
import React from 'react';
import {TouchableOpacity, Text, StyleSheet, SafeAreaView, TextInput} from 'react-native';
const StartPage = () => {
  let username = "unknown user";

  const handleLogin = () => {
    router.replace('/(tabs)/Home'); // Or '/Home' if not inside (tabs)
  };


  return (
      <SafeAreaView  style={styles.container}>
        <TextInput
            style={styles.input}
            placeholder="Username"
            onChangeText={newUsername => username = newUsername}
            defaultValue={"Click here to enter username"}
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
    height:40,
    padding:5,
    backgroundColor: "grey",
    borderRadius: 15,
  }
})
export default StartPage;