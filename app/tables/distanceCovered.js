import { View, Text, StyleSheet } from 'react-native';
import React, { useState, useEffect } from 'react';
import globalStyles, {getLeaderBoard} from './allTable';

const distanceCoveredTable = () => {
    const [data, setData] = useState([]); // Stores leaderboard data
    const [loaded, setLoaded] = useState(false); // Tracks loading state
    const action = "allTime"



    useEffect(() => {
        getLeaderBoard(setData, setLoaded, action);
    }, []);


    return (
        <View style={globalStyles.wrapper}>
            <Text style={globalStyles.title}>Most Ground Covered All Time</Text>
            <View style={globalStyles.table}>
                {/* Table Head */}
                <View style={globalStyles.tablehead}>
                    <View style={{ width: '25%' }}>
                        <Text style={globalStyles.headT}>Position</Text>
                    </View>
                    <View style={{ width: '40%' }}>
                        <Text style={globalStyles.headT}>Name</Text>
                    </View>
                    <View style={{ width: '35%' }}>
                        <Text style={globalStyles.headT}>Distance all time</Text>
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
                                <View key={index} style={globalStyles.tableData}>
                                    <View style={{ width: '25%' }}>
                                        <Text style={globalStyles.valuesT}>{index + 1}</Text>
                                    </View>
                                    <View style={{ width: '40%' }}>
                                        <Text style={globalStyles.valuesT}>{item.username}</Text>
                                    </View>
                                    <View style={{ width: '35%' }}>
                                        <Text style={globalStyles.valuesT}>{item.lifetimeDistance}</Text>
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


