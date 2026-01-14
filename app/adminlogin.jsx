import { AuthContext } from "@/utils/authContext";

import { useRouter } from "expo-router";
import React, { useContext, useState } from "react";
import { Alert, Image, Pressable, StyleSheet, Text, TextInput, View } from "react-native";

import { Colors } from '@/constants/Colors';
import { useColorScheme } from '@/hooks/useColorScheme';

export default function LoginScreen() {

        const router = useRouter();
    
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const { logIn } = useContext(AuthContext);

    const colorScheme = useColorScheme();
    const styles = createStyles(colorScheme);

    function handleUsernameChange(text) {
        setUsername(text);
    }

    function handlePasswordChange(text) {
        setPassword(text);
    }

    function onLogin() {
        if (!username || !password) {
            Alert.alert("Username or password is missing.");
            return;
        }

        // if username + password does not match, same as above.
        // if username exists, check if user is an admin, otherwise same as above

        logIn(true);
        Alert.alert("Success", "Logged in as " + username);

        setUsername("");
        setPassword("");
    }

    return (
        <View style={styles.container}>
            <View style={styles.centerContainer}>

                <Image style={styles.image} source={require("../assets/images/looplet-logo.png")} />
            </View>
            <Text style={styles.label}>Username</Text>
            <TextInput
                style={styles.input}
                placeholder="Enter username"
                value={username}
                onChangeText={handleUsernameChange}
            />

            <Text style={styles.label}>Password</Text>
            <TextInput
                style={styles.input}
                placeholder="Enter password"
                value={password}
                onChangeText={handlePasswordChange}
                secureTextEntry={true}
            />

            <View style={styles.centerContainer}>
                <Pressable style={styles.submitButton} onPress={onLogin}>
                    <Text style={styles.submitText}>Log In</Text>
                </Pressable>
                <Pressable onPress={() => router.replace("/signup")}>
                    <Text style={styles.logins}>Sign Up</Text>
                </Pressable>


                <Pressable onPress={() => router.replace("/login")}>
                    <Text style={styles.logins}>User Login</Text>
                </Pressable>
            </View>
        </View>
    );
}


function createStyles(colorScheme) {
    const theme = Colors[colorScheme] ?? Colors.light;
    return StyleSheet.create({
        container: {
            padding: 20,
            paddingBottom: 80,
            backgroundColor: theme.background,
            flexGrow: 1,
            justifyContent: "center",
        },

        centerContainer: {
            alignItems: "center",
            paddingBottom: 20,
        },

        image: {
            width: 200,
            height: 200,
            borderWidth: 5,
            borderRadius: 15,
            borderColor: theme.tint,
            justifyContent: "center"
        },

        label: {
            fontWeight: "600",
            fontSize: 16,
            marginBottom: 8,
            color: theme.text
        },

        input: {
            borderWidth: 1,
            borderColor: theme.icon,
            borderRadius: 6,
            padding: 10,
            marginBottom: 20,
            fontSize: 16,
            backgroundColor: theme.headerBackground,
        },

        submitButton: {
            marginTop: 30,
            backgroundColor: theme.icon,
            borderRadius: 10,
            paddingVertical: 15,
            alignItems: "center",
            width: 200
        },

        submitText: {
            color: "white",
            fontWeight: "700",
            fontSize: 18,
        },

        logins: {
            marginTop: 10,
            paddingVertical: 15,
            width: 200,
            textAlign: "center",
            color: theme.tint,
            textDecorationLine: "underline",
            fontSize: 15
        }
    });
}
