import {Tabs} from "expo-router";

export default () => {
    return (
        <Tabs>
            <Tabs.Screen name="home" />
            <Tabs.Screen name="Tips" />
            <Tabs.Screen name="run" />
            <Tabs.Screen name="Leaderboard" />
            <Tabs.Screen name="Settings" />
        </Tabs>
    )
}