import { Colors } from '@/constants/Colors';
import { AuthProvider } from "@/utils/authContext";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import React from "react";
import { Appearance } from 'react-native';


export default function RootLayout(){
  
    const colorScheme = Appearance.getColorScheme();

    const theme = colorScheme === 'dark' ? Colors.dark : Colors.light;
    return (
      <AuthProvider>
          <StatusBar style = "auto"/>
          <Stack screenOptions={{ headerStyle: { backgroundColor: theme.tint }, headerTintColor: theme.text, headerShadowVisible: false }}>
            <Stack.Screen name = "(protected)" options={{headerShown : false}}/>
          </Stack>
      </AuthProvider>
    );
}

