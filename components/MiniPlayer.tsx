import { View, Text, Image, TouchableOpacity, StyleSheet } from "react-native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "../types/navigation";
import { usePlayerStore } from "../store/playerStore";
import { Fontisto, Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import Slider from "@react-native-community/slider";
import { useState } from "react";

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;


export default function MiniPlayer() {
    const navigation = useNavigation<NavigationProp>();
    const currentSong = usePlayerStore(state => state.currentSong);
    const isPlaying = usePlayerStore(state => state.isPlaying);
    const toggle = usePlayerStore(state => state.toggle);
    const position = usePlayerStore(state => state.position);
    const duration = usePlayerStore(state => state.duration);
    const seekTo = usePlayerStore(state => state.seekTo);
    const [isSliding, setIsSliding] = useState(false);

    if (!currentSong) return null;

    return (
        <>
            <TouchableOpacity
                activeOpacity={0.9}
                onPress={() => navigation.navigate("Player")}
                style={styles.container}
            >
                <Image source={{ uri: currentSong.image }} style={styles.image} />

                <View style={styles.info}>
                    <Text numberOfLines={1} style={styles.title}>
                        {currentSong.name}
                    </Text>
                    <Text numberOfLines={1} style={styles.artist}>
                        {currentSong.artist}
                    </Text>
                </View>

                <TouchableOpacity onPress={toggle}>
                    <Fontisto
                        name={isPlaying ? "pause" : "play"}
                        size={20}
                        color="#ff8c00"
                    />
                </TouchableOpacity>

                <TouchableOpacity style={styles.skipBtn} activeOpacity={0.5}>
                    <Ionicons name="play-skip-forward" size={20} color="#ff8c00" />
                </TouchableOpacity>
            </TouchableOpacity>
            <Slider
                style={styles.miniSlider}
                minimumValue={0}
                maximumValue={duration}
                value={isSliding ? undefined : position}
                minimumTrackTintColor="#ff8c00"
                maximumTrackTintColor="#eee"
                thumbTintColor="#ff8c00"
                onSlidingStart={() => setIsSliding(true)}
                onSlidingComplete={(value) => {
                    seekTo(value);
                    setIsSliding(false);
                }}
            />
        </>
    );
}
const styles = StyleSheet.create({
    container: {
        height: 70,
        flexDirection: "row",
        alignItems: "center",
        paddingHorizontal: 12,
        backgroundColor: "#fff",
        borderTopWidth: 0.5,
        borderColor: "#ddd",
    },
    image: {
        width: 45,
        height: 45,
        borderRadius: 6,
    },
    info: {
        flex: 1,
        marginLeft: 10,
    },
    title: {
        fontSize: 14,
        fontWeight: "600",
        color: "black"
    },
    artist: {
        fontSize: 12,
        color: "gray",
    },
    skipBtn: {
        marginLeft: 20,
        marginRight: 15
    },
    miniSlider: {
        position: "absolute",
        bottom: 0,
        left: 0,
        right: 0,
        height: 20,
    },
});