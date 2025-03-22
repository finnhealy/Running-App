import React, {useEffect, useState} from 'react'
import {FlatList, StyleSheet, Text, View} from "react-native";
import {StatusBar} from "expo-status-bar";

export default function App() {

  const [data, setData] = useState([]);

  const getLeaderBoard = async() =>
  {
    try {
      const response = await fetch('https://devweb2024.cis.strath.ac.uk/~rnb22142/queries.php');
      const json = await response.json();
      setData(json)
    } catch(error){
      console.error(error);
    }
  }

  useEffect(() => {
    getLeaderBoard();
  }, []);

  return (
      <View style={styles.container}>
        <Text>LeaderBoard</Text>
        <View style={styles.tableHeader}>
          <Text style={styles.headerText}>Username</Text>
          <Text style={styles.headerText}>Distance</Text>
          <Text style={styles.headerText}>Average Speed</Text>
          <Text style={styles.headerText}>Longest Run</Text>
        </View>
        <FlatList data={data}
                  keyExtractor={(item) => item.UserID}
                  renderItem={({item}) => (
                      <View style={styles.row}>
                        <Text style={styles.cell}>{item.username}</Text>
                        <Text style={styles.cell}>{item.lifetimeDistance} m</Text>
                        <Text style={styles.cell}>{item.averageSpeed} kph</Text>
                        <Text style={styles.cell}>{item.longestRun} m</Text>
                      </View>
                  )}
        />
        <StatusBar style="auto"/>
      </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  tableHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: 2,
    marginBottom: 5,
      width: '100%'
  },
    headerText: {
        flex: 1,
        textAlign: 'center',
    },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 6,
    borderBottomWidth: 1,
    width: '100%',
  },
    cell: {
      flex: 1,
      textAlign: 'center',
    }
});