import { AuthContext } from "@/utils/authContext";
import { useRouter } from "expo-router";
import React, { useContext, useState } from "react";
import { Alert, Pressable, StyleSheet, Text, TextInput, View } from "react-native";

import { Colors } from '@/constants/Colors';
import { useColorScheme } from '@/hooks/useColorScheme';


export default function LoginScreen() {
    const router = useRouter();

    const [firstName, setfirstName] = useState("");
    const [lastName, setlastName] = useState("");
    const [email, setEmail] = useState("");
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

function handleEmailChange(text) {
    setEmail(text);
}

function handleFirstNameChange(text) {
    setfirstName(text);
}

function handleLastnameChange(text) {
    setlastName(text);
}


async function onLogin() {
    if (!username || !password || !email || !firstName || !lastName) {
        Alert.alert("Missing Info", "Please fill out all fields.");
        return;
    }

    try {
        
        const response = await fetch("http://192.168.1.73:5000/register", {
            
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                firstName,
                lastName,
                email,
                user: username,
                pwd: password,
            }),
        });

        const data = await response.json();

        if (!response.ok) {
            Alert.alert("Error", data.message || "Something went wrong.");
            return;
        }

        Alert.alert("Success", data.success);
        logIn("user");
        
    } catch (err) {
        console.error(err);
        Alert.alert("Error", "Network error or server is down.");
    }
}


    return (
        <View style={styles.container}>
            <Text style={styles.label}>First Name</Text>
<TextInput
    style={styles.input}
    placeholder="Enter First Name"
    value={firstName}
    onChangeText={handleFirstNameChange}
/>


            <Text style={styles.label}>Last Name</Text>
            <TextInput
                style={styles.input}
                placeholder="Enter Last Name"
                value={lastName}
                onChangeText={handleLastnameChange}
            />
            <Text style={styles.label}>Email</Text>
            <TextInput
                style={styles.input}
                placeholder="Enter email"
                value={email}
                onChangeText={handleEmailChange}
            />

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
                    <Text style={styles.submitText}>Sign Up</Text>
                </Pressable>

                <Pressable onPress={() => router.replace("/login")}>
                    <Text style={styles.logins}>Log In</Text>
                </Pressable>


                <Pressable onPress={() => router.replace("/adminlogin")}>
                    <Text style={styles.logins}>Admin Login</Text>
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
