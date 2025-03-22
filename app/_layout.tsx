import { Stack } from "expo-router";
import { GlobalProvider } from './GlobalContext'; // adjust path if needed

const StackLayout = () => {
    return (
        <GlobalProvider>
            <Stack screenOptions={{ headerShown: false }} />
        </GlobalProvider>
    );
};

export default StackLayout;