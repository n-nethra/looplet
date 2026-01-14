import { Colors } from '@/constants/Colors';
import { AuthContext } from '@/utils/authContext';
import { Redirect, Stack } from 'expo-router';
import { useContext } from 'react';
import { Appearance } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

export default function ProtectedLayout() {
    const colorScheme = Appearance.getColorScheme();

    const theme = colorScheme === 'dark' ? Colors.dark : Colors.light;

    //const isLoggedIn = false;
    const authState = useContext(AuthContext);
    
    console.log("is ready", authState.isReady);
    console.log("is logged in ", authState.isLoggedIn);

    if (!authState.isReady){
        console.log("hit - ready");
        return null;
    }

    if (!authState.isLoggedIn){
        console.log("user not logged in");
        return<Redirect href={"/login"}/>
        
    }

    return (

        <SafeAreaProvider>
            <Stack screenOptions={{ headerStyle: { backgroundColor: theme.tint }, headerTintColor: theme.text, headerShadowVisible: false }}>
                <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
                {/* <Stack.Screen name="(coffee)" options={{ headerShown: false }} /> */}

                <Stack.Screen name="+not-found" options={{ headerShown: false }} />
            </Stack>
        </SafeAreaProvider>
    );
}