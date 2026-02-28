import React, { useEffect, useState } from "react";
import {
    FlatList,
    Image,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { displayAllSongs } from "../api/saavan";
import { usePlayerStore } from "../store/playerStore";
import { normalizedSongDataForDispatch } from "../utils/songDataUtils";

const TABS = ["Suggested", "Songs", "Artists", "Albums"];
const DEFAULT_QUERY = "hollywood";

const HomeScreen = ({ navigation }: any) => {
    const setQueue = usePlayerStore(state => state.setQueue);
    const play = usePlayerStore(state => state.play);
    const [activeTab, setActiveTab] = useState("Songs");
    const [items, setItems] = useState<any[]>([]);
    const [loading, setLoading] = useState(false);
    const [page, setPage] = useState(1);
    const [hasMore, setHasMore] = useState(true);

    const loadData = async (pageNumber = 1, tab = activeTab) => {
        if (loading || !hasMore) return;

        try {
            setLoading(true);

            const results = await displayAllSongs(
                DEFAULT_QUERY,
                tab.toLowerCase(),
                pageNumber
            );

            if (results.length === 0) {
                setHasMore(false);
                return;
            }

            setItems(prev =>
                pageNumber === 1 ? results : [...prev, ...results]
            );

            setPage(pageNumber); //pagination
        } catch (e) {
            console.log("Home fetch error", e);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        resetAndLoad();
    }, [activeTab]);

    const resetAndLoad = () => {
        setHasMore(true);
        setPage(1);
        loadData(1);
    };

    const handleRefresh = () => {
        resetAndLoad();
    };

    const handleNavigationToPlayer = async (item: any, index: number) => {
        const normalizedSongs = items.map(song =>
            normalizedSongDataForDispatch(song)
        );

        await setQueue(normalizedSongs, index);
        await play();
        navigation.navigate("Player");
    };
    const renderItem = ({ item, index }: any) => {
        const imageUri = item?.image?.[1]?.url;

        return (
            <TouchableOpacity
                style={styles.item}
                onPress={() => handleNavigationToPlayer(item, index)}
            >
                <Image
                    source={{ uri: imageUri }}
                    style={[
                        styles.image,
                        activeTab === "Artists" && styles.circularImage,
                    ]}
                />

                <View style={{ flex: 1 }}>
                    <Text numberOfLines={1} style={styles.title}>
                        {item?.name}
                    </Text>

                    <Text numberOfLines={1} style={styles.subtitle}>
                        {activeTab === "Songs" &&
                            item?.artists?.primary?.[0]?.name}

                        {activeTab === "Artists" && "Artist"}

                        {activeTab === "Albums" &&
                            `Album • ${item?.year}`}
                    </Text>
                </View>
            </TouchableOpacity>
        );
    };

    return (
        <View style={styles.container}>
            {/* Top Bar */}
            <View style={styles.topBar}>
                <Text style={styles.header}>Music Player</Text>

                <Ionicons
                    name="search"
                    size={24}
                    color="#000"
                    onPress={() => navigation.navigate("Search")}
                />
            </View>

            {/* Tabs */}
            <View style={styles.tabsContainer}>
                {TABS.map((tab) => {
                    const isActive = activeTab === tab;

                    return (
                        <TouchableOpacity
                            key={tab}
                            onPress={() => setActiveTab(tab)}
                            style={styles.tabItem}
                            activeOpacity={0.7}
                        >
                            <Text
                                style={[
                                    styles.tabText,
                                    isActive && styles.activeTabText,
                                ]}
                            >
                                {tab}
                            </Text>

                            {isActive && <View style={styles.underline} />}
                        </TouchableOpacity>
                    );
                })}
            </View>

            {/* List */}
            <FlatList
                data={items}
                keyExtractor={(item) => item?.id}
                renderItem={renderItem}
                onEndReached={() => loadData(page + 1)}
                onEndReachedThreshold={0.5}
                refreshing={loading}
                onRefresh={handleRefresh}
                ListFooterComponent={
                    loading ? (
                        <Text style={styles.loading}>Loading...</Text>
                    ) : null
                }
                showsVerticalScrollIndicator={false}
            />
        </View>
    );
};

export default HomeScreen;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "white",
        paddingTop: 60,
        paddingHorizontal: 16,
    },

    topBar: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 20,
    },

    header: {
        fontSize: 22,
        fontWeight: "600",
        color: "#000"

    },

    tabsContainer: {
        flexDirection: "row",
        marginBottom: 16,
    },

    tabItem: {
        marginRight: 20,
        alignItems: "center",
    },

    tabText: {
        fontSize: 15,
        color: "#888",
        fontWeight: "500",
    },

    activeTabText: {
        color: "#ff8c00",
    },

    underline: {
        marginTop: 6,
        height: 2,
        width: "100%",
        backgroundColor: "#ff8c00",
        borderRadius: 2,
    },
    item: {
        flexDirection: "row",
        alignItems: "center",
        marginBottom: 14,
    },

    image: {
        width: 55,
        height: 55,
        borderRadius: 8,
        marginRight: 12,
        backgroundColor: "#f2f2f2",
    },

    circularImage: {
        borderRadius: 30,
    },

    title: {
        fontSize: 15,
        fontWeight: "500",
        color: "#000"
    },

    subtitle: {
        fontSize: 13,
        color: "gray",
        marginTop: 2,

    },

    loading: {
        textAlign: "center",
        paddingVertical: 20,
        color: "gray",
    },
});