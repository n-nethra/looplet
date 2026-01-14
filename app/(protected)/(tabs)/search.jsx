import { Colors } from "@/constants/Colors";
import { useColorScheme } from '@/hooks/useColorScheme';
import React, { useEffect, useState } from 'react';
import { FlatList, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function Search() {
  const colorScheme = useColorScheme();
  const styles = createStyles(colorScheme);

  const [searchText, setSearchText] = useState('');
  const [searchedPosts, setSearchedPosts] = useState([]);
  const [errorMessage, setErrorMessage] = useState('');

const [isRefreshing, setIsRefreshing] = useState(false);

function fetchAllPosts() {
  setIsRefreshing(true);
  fetch('http://192.168.1.73:5000/post/search')
    .then((res) => res.json())
    .then((data) => {
      setSearchedPosts(data);
      setErrorMessage('');
    })
    .catch((err) => {
      console.error(err);
      setErrorMessage('Failed to load posts.');
    })
    .finally(() => setIsRefreshing(false));
}


  function handleSearch(text) {
    setSearchText(text);
  }

  // Fetch all approved posts on mount
  useEffect(() => {
     fetchAllPosts();
    fetch('http://192.168.1.73:5000/post/search')
      .then((res) => res.json())
      .then((data) => {
        setSearchedPosts(data);
        setErrorMessage('');
      })
      .catch((err) => {
        console.error(err);
        setErrorMessage('Failed to load posts.');
      });
  }, []);

  // Fetch filtered posts by title when searchText changes
  useEffect(() => {
    if (searchText.trim() === '') return;

fetch(`http://192.168.1.73:5000/post/search?filter=title&value=${searchText}`)
  .then(async (res) => {
    const contentType = res.headers.get("content-type");
    if (!res.ok) {
      const errText = await res.text();
      throw new Error(`Server error: ${errText}`);
    }
    if (!contentType || !contentType.includes("application/json")) {
      throw new Error("Expected JSON, got non-JSON response.");
    }
    return res.json();
  })

      .then((data) => {
        setSearchedPosts(data);
        setErrorMessage('');
      })
      .catch((err) => {
        console.error(err);
        setSearchedPosts([]);
        setErrorMessage('No matching posts found.');
      });
  }, [searchText]);

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.searchbar}
        placeholder="Search locations..."
        placeholderTextColor={Colors[colorScheme].tabIconDefault}
        value={searchText}
        onChangeText={handleSearch}
      />

      {errorMessage !== '' && (
        <Text style={styles.error}>{errorMessage}</Text>
      )}

<FlatList
  data={searchedPosts}
  keyExtractor={(item) => item.id?.toString()}
  onRefresh={fetchAllPosts}
  refreshing={isRefreshing}
  renderItem={({ item }) => (
    <TouchableOpacity style={styles.item}>
      <Text style={styles.title}>{item.title}</Text>
      <Text style={styles.address}>{item.location}</Text>
      {item.tags && (
        <Text style={styles.tags}>{formatTags(item.tags)}</Text>
      )}
    </TouchableOpacity>
  )}
/>

    </View>
  );
}

// Helper: Format tags array into "#tag #another"
function formatTags(tags) {
  return tags.map((tag) => `#${tag}`).join(' ');
}

function createStyles(colorScheme) {
  const theme = Colors[colorScheme] ?? Colors.light;

  return StyleSheet.create({
    container: {
      padding: 16,
      flex: 1,
      backgroundColor: theme.background,
    },
    searchbar: {
      height: 45,
      borderWidth: 1.5,
      borderRadius: 12,
      paddingHorizontal: 15,
      marginBottom: 16,
      fontSize: 16,
      backgroundColor: theme.headerBackground,
      color: theme.text,
      borderColor: theme.tint,
    },
    error: {
      color: 'red',
      marginBottom: 12,
      textAlign: 'center',
    },
    item: {
      paddingVertical: 14,
      paddingHorizontal: 12,
      borderRadius: 10,
      marginBottom: 12,
      backgroundColor: theme.headerBackground,
      shadowColor: theme.icon,
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.2,
      shadowRadius: 3,
    },
    title: {
      fontSize: 18,
      fontWeight: '700',
      marginBottom: 4,
      color: theme.tint,
    },
    address: {
      fontSize: 16,
      marginBottom: 6,
      marginLeft: 10,
      color: theme.tint,
    },
    tags: {
      fontSize: 13,
      color: theme.tabIconDefault,
      marginLeft: 10,
    }
  });
}
