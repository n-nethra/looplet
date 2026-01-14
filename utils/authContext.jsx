import AsyncStorage from "@react-native-async-storage/async-storage";

import { SplashScreen, useRouter } from "expo-router";
import { createContext, useEffect, useState } from "react";

SplashScreen.preventAutoHideAsync();

const authStorageKey = "auth-key";

export const AuthContext = createContext({
    isLoggedIn: false,
    isReady: false,
    isAdmin: false,
    logIn: (role) => {},
    logOut: () => {},
});


export function AuthProvider({ children }) {
    const [isReady, setIsReady] = useState(false);
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [isAdmin, setIsAdmin] = useState(false);
    const router = useRouter();

    const storeAuthState = async (newState) => { //to save to the device whether logged in or not so it doesn't reset when reopenig
        try {
            const jsonValue = JSON.stringify(newState);
            await AsyncStorage.setItem(authStorageKey, jsonValue);
        } catch (error) {
            console.log("Error saving", error);
        }
    };

    const logIn = (role) => {
        setIsLoggedIn(true);
        setIsAdmin(role);
        storeAuthState({ isLoggedIn: true,isAdmin: role });
        router.replace("/");
    };

    const logOut = () => {
        setIsLoggedIn(false);
        setIsAdmin(false);
        storeAuthState({ isLoggedIn: false, isAdmin: false  });
        router.replace("/login");
    };

    useEffect(() => {
        const getAuthFromStorage = async () => {
            //simulates a delay
            await new Promise((res) => setTimeout(() => res(null), 1000));
            try {
                const value = await AsyncStorage.getItem(authStorageKey);
                if (value !== null) {
                    const auth = JSON.parse(value);
                    setIsLoggedIn(auth.isLoggedIn);
                    setIsAdmin(auth.isAdmin);
                }
            }

            catch (error) {
                console.log("Error fetching from storage", error);
            }
            setIsReady(true);
        };
        getAuthFromStorage();

    }, []);

    useEffect(() => {
        if (isReady) {
            SplashScreen.hideAsync();
        }
    }, [isReady]);

return (
    <AuthContext.Provider value={{ isReady, isLoggedIn, isAdmin, logIn, logOut }}>
        {children}
    </AuthContext.Provider>
);

}




