import { View, Text, StyleSheet } from 'react-native';
import React, { useState, useEffect } from 'react';

const distanceCoveredTable = () => {
    const [leaderboardData, setLeaderboardData] = useState([]);
    const [loaded, setLoaded] = useState(false);

    useEffect(() => {
        fetch('https://devweb2024.cis.strath.ac.uk/~rnb22142/queries.php')
            .then((response) => response.json())
            .then((data) => {
                setLeaderboardData(data);
                setLoaded(true);
            })
            .catch((error) => {
                console.error(error);
            });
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
                    [...leaderboardData]
                        .sort((a, b) => b.lifetimeDistance - a.lifetimeDistance)
                        .map((data, index) => (
                            <View key={index} style={styles.tableData}>
                                <View style={{ width: '25%' }}>
                                    <Text style={styles.valuesT}>{index + 1}</Text>
                                </View>
                                <View style={{ width: '40%' }}>
                                    <Text style={styles.valuesT}>{data.username}</Text>
                                </View>
                                <View style={{ width: '35%' }}>
                                    <Text style={styles.valuesT}>{data.lifetimeDistance}</Text>
                                </View>
                            </View>
                        ))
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
