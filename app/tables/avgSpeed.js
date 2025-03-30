import { View, Text, StyleSheet } from 'react-native';
import React, {useState, useEffect, useContext} from 'react';
import globalStyles, {getLeaderBoard} from './allTable';
import {GlobalContext} from "../GlobalContext";

const fastestRunner = () => {
    const [data, setData] = useState([]); // Stores leaderboard data
    const [loaded, setLoaded] = useState(false); // Tracks loading state
    const action = "allTime"
    const {username, weeklyGoal, Units} = useContext(GlobalContext);
    const speedMultiplier = Units === "km" ? 1 : 0.621;

    useEffect(() => {
        getLeaderBoard(setData, setLoaded, action);
    }, []);

    return (
        <View style={globalStyles.wrapper}>
            <Text style={globalStyles.title}>Fastest Feet</Text>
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
                        <Text style={globalStyles.headT}>Speed</Text>
                    </View>
                </View>

                {/* Table Body */}
                {!loaded ? (
                    <Text>Loading...</Text>
                ) : (
                    Array.isArray(data) ? (
                        data
                            .sort((a, b) => b.averageSpeed - a.averageSpeed)
                            .map((item, index) => (
                                <View key={index} style={globalStyles.tableData}>
                                    <View style={{ width: '25%' }}>
                                        <Text style={globalStyles.valuesT}>{index + 1}</Text>
                                    </View>
                                    <View style={{ width: '40%' }}>
                                        <Text style={globalStyles.valuesT}>{item.username}</Text>
                                    </View>
                                    <View style={{ width: '35%' }}>
                                        {/*Line below handles conversion to the users choice of units*/}
                                        <Text style={globalStyles.valuesT}>{(parseInt(item.averageSpeed) * speedMultiplier).toFixed(2)}{Units}/hr</Text>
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

export default fastestRunner;


