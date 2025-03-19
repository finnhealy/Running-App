import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/Ionicons';
import HomeScreen from './Home';
import TipsScreen from './Tips';
import RunScreen from './Run';
import LeaderboardScreen from './Leaderboard';
import SettingsScreen from './Settings';
import icons from '../../constants/icons';
import {GlobalProvider} from "../GlobalContext";

const Tabs = createBottomTabNavigator();

export default () => {
    return (
        <GlobalProvider>
            <Tabs.Navigator>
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
                component={TipsScreen}  // Pass the TipsScreen component here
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
            <Tabs.Screen
                name="Leaderboard"
                component={LeaderboardScreen}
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
};
