import {Tabs} from "expo-router";

export default () => {
    return (
        <Tabs>
            <Tabs.Screen name="Home" />
            <Tabs.Screen name="Tips" />
            <Tabs.Screen name="Run" />
            <Tabs.Screen name="Leaderboard" />
            <Tabs.Screen name="Settings" />
        </Tabs>
    )
}