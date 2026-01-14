import { Colors } from "@/constants/Colors";
import { useColorScheme } from "@/hooks/useColorScheme";
import * as ImagePicker from 'expo-image-picker';
import React, { useState } from "react";
import { Alert, Keyboard, Pressable, StyleSheet, Text, TextInput, TouchableWithoutFeedback, View } from "react-native"; // <-- import Image

export default function PostScreen() {
  const colorScheme = useColorScheme();
  const styles = createStyles(colorScheme);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [selectedTags, setSelectedTags] = useState("");
  const [location, setLocation] = useState("");
  const [image, setImage] = useState(null);

  async function pickImage() {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== "granted") {
      Alert.alert("Permission Denied");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 1,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  }

async function onSubmit() {
  if (!title || !description || !selectedTags || !location || !image) {
    Alert.alert("Fill in all fields");
    return;
  }

  const formData = new FormData();

  formData.append("title", title);
  formData.append("location", location);
  formData.append("description", description);

  // Convert "#fun #outside" → ["fun", "outside"]
  const tagsArray = selectedTags
    .split(" ")
    .filter((tag) => tag.startsWith("#"))
    .map((tag) => tag.slice(1).toLowerCase());

  tagsArray.forEach(tag => formData.append("tags[]", tag));

  // Attach image file
  formData.append("image", {
    uri: image,
    name: "photo.jpg",
    type: "image/jpeg"
  });

  try {
    const response = await fetch("http://192.168.1.73:5000/post/create", {
      method: "POST",
      body: formData,
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Failed to post.");
    }

    Alert.alert("Posted!", result.success);
    setTitle("");
    setDescription("");
    setSelectedTags("");
    setLocation("");
    setImage(null);
  } catch (err) {
    console.error(err);
    Alert.alert("Error", err.message);
  }
}


  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <View style={styles.container}>
        <Text style={styles.label}>Title</Text>
        <TextInput
          style={styles.input}
          placeholder="Title of Event..."
          value={title}
          onChangeText={setTitle}
        />

        <Text style={styles.label}>Description</Text>
        <TextInput
          style={styles.input}
          placeholder="Description of event..."
          multiline
          value={description}
          onChangeText={setDescription}
        />

        <Text style={styles.label}>Location</Text>
        <TextInput
          style={styles.input}
          placeholder="Event location..."
          value={location}
          onChangeText={setLocation}
        />

        <Text style={styles.label}>Tags</Text>
        <TextInput
          style={styles.input}
          placeholder="Tags... ex: #outside #family"
          multiline
          value={selectedTags}
          onChangeText={setSelectedTags}
        />

        <Text style={styles.label}>Image</Text>
        <Pressable style={styles.imageSelect} onPress={pickImage}>
          <Text style={styles.buttonText}>Pick an Image</Text>
        </Pressable>

        <Pressable style={styles.submitButton} onPress={onSubmit}>
          <Text style={styles.submitText}>Post Event</Text>
        </Pressable>
      </View>
    </TouchableWithoutFeedback>
  );
}

function createStyles(colorScheme) {
  const theme = Colors[colorScheme] ?? Colors.light;

  return StyleSheet.create({
    container: {
      padding: 20,
      backgroundColor: theme.background,
      flex: 1
    },

    label: {
      fontWeight: "600",
      fontSize: 18,
      marginBottom: 10,
      color: theme.text
    },

    input: {
      height: 45,
      borderColor: theme.icon,
      borderWidth: 2,
      borderRadius: 10,
      paddingHorizontal: 15,
      marginBottom: 20,
      backgroundColor: theme.headerBackground,
      fontSize: 16,
      color: theme.text
    },

    submitButton: {
      backgroundColor: theme.tint,
      borderRadius: 12,
      paddingVertical: 14,
      alignItems: "center",
      marginTop: 10
    },

    submitText: {
      color: theme.headerBackground,
      fontWeight: "700",
      fontSize: 18
    },

    buttonText:{
      color: theme.header,
      fontWeight: "700",
      fontSize: 18
    },

    imageSelect: {
      backgroundColor: theme.headerBackground,
      width: 150,
      borderWidth: 2,
      borderColor: theme.icon,
      borderRadius: 12,
      paddingVertical: 14,
      marginBottom: 20,
      color: theme.text,
      alignItems: "center"
    }

  });
}
