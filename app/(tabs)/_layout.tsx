import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from "@react-navigation/stack";

import Icon from 'react-native-vector-icons/Ionicons';

import HomeScreen from './Home';
import TipsScreen from './Tips';
import RunScreen from './Run';
import SettingsScreen from './Settings';

import LeaderboardScreen from './Leaderboard';

// Import the tables from directory
import DistanceCoveredW from '../tables/distanceWeek';
import DistanceCoveredAT from '../tables/distanceCovered';
import longestRunTW from '../tables/longestRunTW';
import fastestRunner from '../tables/avgSpeed';
import fastestRunnerW from '../tables/avgSpeedW';


import { GlobalProvider } from '../GlobalContext';

const Stack = createStackNavigator();
const Tabs = createBottomTabNavigator();

// Stack Navigator for Leaderboard
function LeaderboardStack() {
    return (
        <Stack.Navigator screenOptions={{ headerShown: false }}>
            <Stack.Screen name="LeaderboardMain" component={LeaderboardScreen} />

            <Stack.Screen
                name="Weekly Distance"
                component={DistanceCoveredW}
                options={{ presentation: 'modal' }}
            />
            <Stack.Screen
                name="DistanceAllTime"
                component={DistanceCoveredAT}
                options={{ presentation: 'modal' }}
            />
            <Stack.Screen
                name="longestRunTW"
                component={longestRunTW}
                options={{ presentation: 'modal' }}
            />
            <Stack.Screen
                name="Fastest Feet"
                component={fastestRunner}
                options={{ presentation: 'modal' }}
            />
            <Stack.Screen
                name="Week Fastest"
                component={fastestRunnerW}
                options={{ presentation: 'modal' }}
            />
        </Stack.Navigator>
    );
}

export default () => {
    return (
        <GlobalProvider>

            <Tabs.Navigator screenOptions={{ headerShown: false }}>
                <Tabs.Screen
                    name="Home"
                    component={HomeScreen}
                    options={{
                        tabBarIcon: ({ color, size }) => (
                            <Icon name="home-outline" size={size} color={color} />
                        ),
                    }}
                />
                <Tabs.Screen
                    name="Tips"
                    component={TipsScreen}
                    options={{
                        tabBarIcon: ({ color, size }) => (
                            <Icon name="bulb-outline" size={size} color={color} />
                        ),
                    }}
                />
                <Tabs.Screen
                    name="Run"
                    component={RunScreen}
                    options={{
                        tabBarIcon: ({ color, size }) => (
                            <Icon name="play" size={size} color={color} />
                        ),
                    }}
                />
                {/* Use LeaderboardStack instead of LeaderboardScreen */}
                <Tabs.Screen
                    name="Leaderboard"
                    component={LeaderboardStack}
                    options={{
                        tabBarIcon: ({ color, size }) => (
                            <Icon name="trophy-outline" size={size} color={color} />
                        ),
                    }}
                />
                <Tabs.Screen
                    name="Settings"
                    component={SettingsScreen}
                    options={{
                        tabBarIcon: ({ color, size }) => (
                            <Icon name="settings-outline" size={size} color={color} />
                        ),
                    }}
                />
            </Tabs.Navigator>
        </GlobalProvider>
    );
}

