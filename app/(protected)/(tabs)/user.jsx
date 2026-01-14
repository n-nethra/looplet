import { AuthContext } from "@/utils/authContext";
import React, { useContext, useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { Colors } from '@/constants/Colors';
import { useColorScheme } from '@/hooks/useColorScheme';



export default function LogoutScreen() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const { logOut } = useContext(AuthContext);

    const colorScheme = useColorScheme();
    const styles = createStyles(colorScheme);


    function onLogout() {
        logOut();
        setUsername("");
        setPassword("");
    }


    return (
        <View style={styles.container}>
            {/*TODO: Add actual username and email */}
            <Text style={styles.label}>Username</Text>
            <Text style={styles.label}>Email</Text>

            <Pressable style={styles.submitButton} onPress={onLogout}>
                <Text style={styles.submitText}>Log Out</Text>
            </Pressable>
        </View>
    );
}

function createStyles(colorScheme) {
    const theme = Colors[colorScheme] ?? Colors.light;

    return StyleSheet.create({
        container: {
            padding: 20,
            paddingBottom: 180,
            backgroundColor: theme.background,
            flexGrow: 1,
            justifyContent: "center",
        },

        label: {
            fontWeight: "600",
            fontSize: 16,
            margin: 20,
            color: theme.text

        },

        input: {
            borderWidth: 1,
            borderColor: theme.tint,
            borderRadius: 6,
            padding: 10,
            marginBottom: 20,
            fontSize: 16,
            backgroundColor: theme.headerBackground,
        },
        submitButton: {
            backgroundColor: theme.tint,
            borderRadius: 12,
            paddingVertical: 14,
            alignItems: "center",
            marginTop: 10,
        },
        submitText: {
            color: theme.headerBackground,
            fontWeight: "700",
            fontSize: 18,
        },
    });
}