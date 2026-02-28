import { ActivityIndicator, FlatList, Image, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import { searchSongs } from '../api/saavan'
import { Ionicons } from "@expo/vector-icons"
import useDebounce from '../hooks/useDebounce'
import { searchHistory } from '../utils/recentSearchesUtils'
import { usePlayerStore } from '../store/playerStore'
import { normalizedSongDataForDispatch } from '../utils/songDataUtils'


const TABS = ["Songs", "Artists", "Albums"];

const SearchScreen = ({ navigation }: any) => {
    const setQueue = usePlayerStore(state => state.setQueue);
    const play = usePlayerStore(state => state.play);
    const { recentSearches, addToHistory, removeItem, clearAll } = searchHistory()
    const [searchQuery, setSearchQuery] = useState("")
    const [songs, setSongs] = useState<any[]>([])
    const [loading, setLoading] = useState(false)
    const debouncedSearchTerm = useDebounce(searchQuery, 300)
    const [activeTab, setActiveTab] = useState("Songs");

    const loadSongs = async () => {
        if (debouncedSearchTerm.trim() === "") {
            setSongs([]);
            setLoading(false);
            return;
        }
        setLoading(true)
        const results = await searchSongs(activeTab.toLowerCase(), debouncedSearchTerm)
        if (searchQuery !== debouncedSearchTerm) return

        setSongs(results)
        setLoading(false)
    }

    useEffect(() => {
        loadSongs()
    }, [debouncedSearchTerm, activeTab])

    //handles recent searches
    const handleAddToSearchHistory = () => {
        if (searchQuery.trim()) {
            addToHistory(searchQuery)
        }
    }

    //passing one song data (clicked one) and normalize the data
    const handleNavigationToPlayer = async (item: any, index: number) => {
        const normalizedSongs = songs.map(song =>
            normalizedSongDataForDispatch(song)
        );

        await setQueue(normalizedSongs, index);
        await play();
        navigation.navigate("Player");
    };
    return (
        <View style={styles.container}>
            <View style={styles.topBar}>
                <TouchableOpacity activeOpacity={1} style={styles.backIcon}>
                    <Ionicons
                        name="arrow-back"
                        size={24}
                        style={styles.backIcon}
                        onPress={() => navigation.goBack()}
                    />
                </TouchableOpacity>

                {/* searchbar */}
                <View style={styles.searchContainer}>
                    <Ionicons name="search" size={20} color="gray" />
                    <TextInput
                        value={searchQuery}
                        onChangeText={setSearchQuery}
                        onSubmitEditing={handleAddToSearchHistory}
                        placeholder="Search songs..."
                        placeholderTextColor={"#000"}
                        style={styles.input}
                        returnKeyType="search"
                    />
                </View>
            </View>

            {/* recent searches container */}
            {searchQuery === "" ? (
                <View>
                    {recentSearches.length > 0 &&
                        <View style={styles.clearAllContainer}>
                            <Text style={styles.recentText}>Recent Searches</Text>
                            <TouchableOpacity activeOpacity={1} onPress={() => clearAll()}>
                                <Text style={styles.clearAllText}>Clear All</Text>
                            </TouchableOpacity>
                        </View>}
                    {recentSearches.map(item =>
                        <View key={item} style={styles.recetSearchContainer}>
                            <Text style={styles.recentSearchItemText}>{item}</Text>
                            <TouchableOpacity activeOpacity={1} onPress={() => removeItem(item)}>
                                <Ionicons name='close' size={20} />
                            </TouchableOpacity>
                        </View>
                    )}
                </View>
            ) : (

                <View>
                    {/* pill-tabs */}
                    <View style={styles.tabsContainer}>
                        {TABS.map((tab) => (
                            <TouchableOpacity
                                key={tab}
                                activeOpacity={0.8}
                                onPress={() => setActiveTab(tab)}
                                style={[
                                    styles.bubble,
                                    activeTab === tab ? styles.activeBubble : styles.inactiveBubble
                                ]}
                            >
                                <Text style={[
                                    styles.bubbleText,
                                    activeTab === tab ? styles.activeBubbleText : styles.inactiveBubbleText
                                ]}>
                                    {tab}
                                </Text>
                            </TouchableOpacity>
                        ))}
                    </View>

                    {/* list below the serachbar */}

                    {loading ? <ActivityIndicator /> :
                        <FlatList
                            data={songs}
                            keyExtractor={(item) => item.id}
                            refreshing={loading}
                            onRefresh={loadSongs}
                            renderItem={({ item, index }) => (
                                <>
                                    {/* {console.log("from item", item)} */}
                                    {item?.length !== 0 || item?.name !== undefined ? (
                                        <TouchableOpacity
                                            style={styles.item}
                                            onPress={() => handleNavigationToPlayer(item, index)}                                       >
                                            {/* conditional image rendering */}
                                            <Image
                                                source={{
                                                    uri: item?.image[1]?.url
                                                }}
                                                style={[styles.image,
                                                activeTab === "Artists" && { borderRadius: 30 }]}
                                            />
                                            {/* conditional list appears here*/}
                                            <View style={{ flex: 1 }}>
                                                <Text numberOfLines={1} style={styles.title}>
                                                    {item?.name}
                                                </Text>
                                                <Text numberOfLines={1} style={styles.subtitle}>
                                                    {activeTab === "Songs" && item?.artists?.all[0]?.name}
                                                    {activeTab === "Artists" && "Artist"}
                                                    {activeTab === "Albums" && "Album • " + item?.year}
                                                </Text>
                                            </View>
                                        </TouchableOpacity>
                                    ) : (
                                        <View>
                                            <Text>Not Found!</Text>
                                        </View>
                                    )}
                                </>
                            )}
                        />}
                </View>
            )}
        </View>
    );
}




export default SearchScreen

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "white",
        paddingTop: 60,
        paddingHorizontal: 16,
    },

    topBar: {
        flexDirection: "row",
        alignItems: "center",
        marginBottom: 16,
    },

    header: {
        fontSize: 22,
        fontWeight: "600",
        marginBottom: 12,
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
        backgroundColor: "red"
    },
    title: {
        fontSize: 15,
        fontWeight: "500",
        color: "black"
    },
    subtitle: {
        fontSize: 13,
        color: "gray",
        marginTop: 2,
    },

    searchContainer: {
        flex: 1,
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#cbcaca",
        borderRadius: 10,
        paddingHorizontal: 12,
        borderEndEndRadius: 8,
        borderTopEndRadius: 8,
        borderTopLeftRadius: 8,
        borderStartEndRadius: 8
    },

    input: {
        flex: 1,
        paddingVertical: 10,
        paddingLeft: 8,
    },

    backIcon: {
        marginRight: 10,
        color: "#000"
    },
    tabsContainer: {
        flexDirection: "row",
        gap: 10,
        marginBottom: 20,
        paddingVertical: 5,
    },
    bubble: {
        paddingHorizontal: 20,
        paddingVertical: 6,
        borderRadius: 25,
        borderWidth: 1,
    },
    activeBubble: {
        backgroundColor: "#ff8c00",
        borderColor: "#fff",
    },
    inactiveBubble: {
        backgroundColor: "#f2f2f2",
        borderColor: "#e0e0e0",
    },
    bubbleText: {
        fontSize: 14,
        fontWeight: "600",
    },
    activeBubbleText: {
        color: "#fff",
    },
    inactiveBubbleText: {
        color: "#666",
    },
    recetSearchContainer: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        paddingVertical: 5
    },
    recentSearchItemText: {
        fontSize: 16,
        color: "#000"
    },
    clearAllContainer: {
        flexDirection: "row",
        justifyContent: "space-between",
        borderBottomWidth: 0.2,
        borderBottomColor: "grey",
        paddingVertical: 8
    },
    clearAllText: {
        color: "#ff8c00"
    },
    recentText: {
        fontSize: 17,
        color: "#000"
    }

});