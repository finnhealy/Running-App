import { View, Text, StyleSheet } from 'react-native';
import React, { useState, useEffect } from 'react';

const distanceCoveredTable = () => {
    const [data, setData] = useState([]); // Stores leaderboard data
    const [loaded, setLoaded] = useState(false); // Tracks loading state

    const getLeaderBoard = async () => {
        try {
            const response = await fetch('https://devweb2024.cis.strath.ac.uk/~rnb22142/queries.php',
                {
                    method : 'POST',
                    headers: {
                        'Content-Type' : 'application/x-www-form-urlencoded',
                    },
                    body : `action=allTime`
                });
            const json = await response.json();
            console.log(json);
            setData(json); // Store data
            setLoaded(true); // Mark as loaded
        } catch (error) {
            console.error(error);
        }
    };

    useEffect(() => {
        getLeaderBoard();
    }, []);

    return (
        <View style={styles.wrapper}>
            <Text style={styles.title}>Most Ground Covered All Time</Text>
            <View style={styles.table}>
                {/* Table Head */}
                <View style={styles.tablehead}>
                    <View style={{ width: '25%' }}>
                        <Text style={styles.headT}>Position</Text>
                    </View>
                    <View style={{ width: '40%' }}>
                        <Text style={styles.headT}>Name</Text>
                    </View>
                    <View style={{ width: '35%' }}>
                        <Text style={styles.headT}>Distance all time</Text>
                    </View>
                </View>

                {/* Table Body */}
                {!loaded ? (
                    <Text>Loading...</Text>
                ) : (
                    Array.isArray(data) ? (
                        data
                            .sort((a, b) => b.lifetimeDistance - a.lifetimeDistance)
                            .map((item, index) => (
                                <View key={index} style={styles.tableData}>
                                    <View style={{ width: '25%' }}>
                                        <Text style={styles.valuesT}>{index + 1}</Text>
                                    </View>
                                    <View style={{ width: '40%' }}>
                                        <Text style={styles.valuesT}>{item.username}</Text>
                                    </View>
                                    <View style={{ width: '35%' }}>
                                        <Text style={styles.valuesT}>{item.lifetimeDistance}</Text>
                                    </View>
                                </View>
                            ))
                    ) : (
                        <Text>Error loading data</Text>
                    )
                )}

            </View>
        </View>
    );
};

export default distanceCoveredTable;

const styles = StyleSheet.create({
    wrapper: {
        marginTop: 20, // 20
        flex: 1,
        padding: 2,
        JustifyContent: "center",
        alignItems: "center",
    },
    title: {
        padding: 2,
        color: '#0F0B90',
        fontSize: 30,
        fontWeight: "bold",
    },
    table: {
        margin: 15,
    },
    tablehead: {
        flexDirection: 'row',
        backgroundColor: "#3b82f6",
        padding: 10,
    },
    headT: {
        color: "white",
        fontWeight: "bold",
    },
    tableData: {
        fontSize: 11,
        flexDirection: 'row',
        backgroundColor: "#b0b2b8",
        padding: 10,
    },
    valuesT: {
        fontSize: 14,
    },
});
