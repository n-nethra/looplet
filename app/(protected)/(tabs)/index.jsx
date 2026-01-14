import * as Location from 'expo-location';
import React, { useCallback, useEffect, useState } from 'react';
import { Button, Dimensions, Image, StyleSheet, Text, View } from 'react-native';
import MapView, { Callout, Marker, Polygon } from 'react-native-maps';

import { Colors } from '@/constants/Colors';
import { useColorScheme } from '@/hooks/useColorScheme';

const sbPolygonCoords = [
  { latitude: 40.418145, longitude: -74.585967 },
  { latitude: 40.442271, longitude: -74.531347 },
  { latitude: 40.393654, longitude: -74.436590 },
  { latitude: 40.327688, longitude: -74.505677 },
  { latitude: 40.365368, longitude: -74.625840 },
];

export default function App() {
  const colorScheme = useColorScheme();
  const styles = createStyles(colorScheme);

  const [region, setRegion] = useState({
    latitude: 40.3923,
    longitude: -74.5211,
    latitudeDelta: 0.1,
    longitudeDelta: 0.1,
  });

  const [markers, setMarkers] = useState([]);
  const [refreshing, setRefreshing] = useState(false);

  const fetchAndGeocodePosts = useCallback(async () => {
    setRefreshing(true);
    const permission = await Location.requestForegroundPermissionsAsync();
    if (permission.status !== "granted") {
      console.log("Location permission denied");
      setRefreshing(false);
      return;
    }

    try {
      const res = await fetch('http://192.168.1.73:5000/post/search');
      if (!res.ok) throw new Error('Failed to fetch posts');
      const posts = await res.json();

      const geocodedMarkers = [];

      for (const post of posts) {
        if (!post.location) continue;

        const geo = await Location.geocodeAsync(post.location);
        if (!geo || geo.length === 0) {
          console.warn(`Could not geocode address: ${post.location}`);
          continue;
        }

        geocodedMarkers.push({
          id: post.id,
          title: post.title,
          description: post.description,
          latitude: geo[0].latitude,
          longitude: geo[0].longitude,
          image: `http://192.168.1.73:5000/uploads/${post.image}`, 
        });
      }

      setMarkers(geocodedMarkers);
    } catch (err) {
      console.error("Error fetching or geocoding posts:", err);
    } finally {
      setRefreshing(false);
    }
  }, []);

  // Fetch on mount and set interval to auto-refresh every 30 seconds
  useEffect(() => {
    fetchAndGeocodePosts();

    const interval = setInterval(() => {
      fetchAndGeocodePosts();
    }, 30000);

    return () => clearInterval(interval);
  }, [fetchAndGeocodePosts]);

  return (
    <View style={styles.container}>
      <MapView
        style={styles.map}
        region={region}
        onRegionChangeComplete={setRegion}
      >
        <Polygon
          coordinates={sbPolygonCoords}
          strokeColor="rgba(0, 145, 22, 0.6)"
          fillColor="rgba(87, 255, 41, 0.25)"
          strokeWidth={2}
        />

        {markers.map((marker) => (
          <Marker
            key={marker.id}
            coordinate={{ latitude: marker.latitude, longitude: marker.longitude }}
            title={marker.title}
            description={marker.description}
            pinColor="green"
          >
            <Callout>
              <View style={styles.calloutBackground}>
                <Image source={{ uri: marker.image }} style={styles.calloutImage} />
                <View style={{ flexShrink: 1, paddingLeft: 10 }}>
                  <Text style={styles.calloutTitle}>{marker.title}</Text>
                  <Text style={styles.calloutDescription}>{marker.description}</Text>
                  {/* Replace hardcoded tags below with dynamic if you want */}
                  <View style={styles.tagsContainer}>
                    <View style={styles.tag}><Text style={styles.tagText}>Popular</Text></View>
                    <View style={styles.tag}><Text style={styles.tagText}>Nature</Text></View>
                    <View style={styles.tag}><Text style={styles.tagText}>Family</Text></View>
                  </View>
                </View>
              </View>
            </Callout>
          </Marker>
        ))}
      </MapView>

      {/* Optional manual refresh button */}
      <View style={{ position: 'absolute', top: 40, right: 20, zIndex: 10 }}>
        <Button title={refreshing ? "Refreshing..." : "Refresh Map"} onPress={fetchAndGeocodePosts} disabled={refreshing} />
      </View>
    </View>
  );
}

function createStyles(colorScheme) {
  const theme = Colors[colorScheme] ?? Colors.light;

  return StyleSheet.create({
    container: {
      flex: 1,
      justifyContent: "center"
    },
    map: {
      width: Dimensions.get('window').width,
      height: Dimensions.get('window').height
    },
    calloutBackground: {
      backgroundColor: theme.background,
      padding: 10,
      borderRadius: 20,
      borderColor: theme.tint,
      borderWidth: 1,
      maxWidth: 250,
    },
    calloutTitle: {
      fontWeight: 'bold',
      fontSize: 16,
      marginBottom: 4,
      color: theme.tint,
      flexWrap: 'wrap',
    },
    calloutDescription: {
      fontSize: 14,
      marginBottom: 6,
      color: theme.text,
      flexWrap: 'wrap',
    },
    tagsContainer: {
      flexDirection: 'row',
      flexWrap: 'wrap'
    },
    tag: {
      backgroundColor: theme.headerBackground,
      borderRadius: 12,
      paddingVertical: 4,
      paddingHorizontal: 8,
      marginRight: 6,
      marginBottom: 4
    },
    tagText: {
      fontSize: 12,
      color: theme.text
    },
    calloutImage: {
      width: 100,
      height: 100,
      borderRadius: 10,
      marginBottom: 8,
    }
  });
}
