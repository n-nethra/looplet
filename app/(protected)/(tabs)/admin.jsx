import { Colors } from "@/constants/Colors";
import { useColorScheme } from '@/hooks/useColorScheme';
import { AuthContext } from '@/utils/authContext';
import { useRouter } from 'expo-router';
import React, { useContext, useEffect, useState } from 'react';
import { Alert, FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function AdminScreen() {
    const { isAdmin } = useContext(AuthContext);
    const router = useRouter();
    const colorScheme = useColorScheme();
    const styles = createStyles(colorScheme);

    const [posts, setPosts] = useState([]);
    const [isRefreshing, setIsRefreshing] = useState(false);

    useEffect(() => {
        if (!isAdmin) {
            router.replace('/');
        } else {
            fetchPendingPosts();
        }
    }, [isAdmin]);

    const fetchPendingPosts = async () => {
        setIsRefreshing(true);
        try {
            const response = await fetch('http://192.168.1.73:5000/post/pending');
            if (!response.ok) throw new Error('Failed to fetch pending posts');
            const data = await response.json();
            setPosts(data);
        } catch (err) {
            console.error(err);
            Alert.alert("Error", "Could not load pending posts.");
        } finally {
            setIsRefreshing(false);
        }
    };

    const updatePostStatus = async (postId, status) => {
        try {
            const response = await fetch('http://192.168.1.73:5000/post/updateStatus', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ postId, status }),
            });

            const result = await response.json();

            if (!response.ok) {
                Alert.alert("Error", result.message || "Failed to update post status.");
                return;
            }

            // After update, re-fetch the pending posts list from server for fresh data
            await fetchPendingPosts();

            console.log(result.success);
        } catch (err) {
            console.error(err);
            Alert.alert("Error", "Server error.");
        }
    };

    const tagFormat = (item) => item.tags?.map(tag => `#${tag}`).join(" ") || "";

    return (
        <View style={styles.container}>
            <FlatList
                data={posts}
                keyExtractor={(item) => item.id.toString()}
                refreshing={isRefreshing}
                onRefresh={fetchPendingPosts}
                renderItem={({ item }) => (
                    <View style={styles.item}>
                        <Text style={styles.title}>{item.title}</Text>
                        <Text style={styles.tags}>{item.location}</Text>
                        <Text style={styles.tags}>{item.description}</Text>
                        <Text style={styles.tags}>{tagFormat(item)}</Text>

                        <View style={styles.buttonRow}>
                            <TouchableOpacity
                                style={[styles.button, styles.approveButton]}
                                onPress={() => updatePostStatus(item.id, 'approved')}
                            >
                                <Text style={styles.buttonText}>Approve</Text>
                            </TouchableOpacity>

                            <TouchableOpacity
                                style={[styles.button, styles.declineButton]}
                                onPress={() => updatePostStatus(item.id, 'declined')}
                            >
                                <Text style={styles.buttonText}>Decline</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                )}
                ListEmptyComponent={<Text style={styles.tags}>No pending posts.</Text>}
            />
        </View>
    );
}

function createStyles(colorScheme) {
    const theme = Colors[colorScheme] ?? Colors.light;

    return StyleSheet.create({
        container: {
            padding: 16,
            flex: 1,
            backgroundColor: theme.background,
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
            marginBottom: 6,
            color: theme.tint,
        },
        tags: {
            fontSize: 13,
            color: theme.tabIconDefault,
            marginBottom: 4,
        },
        buttonRow: {
            flexDirection: 'row',
            justifyContent: 'space-between',
            marginTop: 10,
        },
        button: {
            flex: 1,
            paddingVertical: 8,
            borderRadius: 6,
            alignItems: 'center',
            marginHorizontal: 5,
        },
        approveButton: {
            backgroundColor: 'green',
        },
        declineButton: {
            backgroundColor: 'red',
        },
        buttonText: {
            color: 'white',
            fontWeight: '600',
        }
    });
}
