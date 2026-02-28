import React, { useRef, useState } from "react";
import {
    View,
    Text,
    Image,
    StyleSheet,
    TouchableOpacity,
    Animated,
    ScrollView,
} from "react-native";
import {
    Ionicons,
    Feather,
    MaterialIcons,
    FontAwesome,
} from "@expo/vector-icons";
import { usePlayerStore } from "../store/playerStore";
import { animateJump, animatePlayButton } from "../animations/playerScreenAnims";
import { formatSongTime } from "../utils/timesUtils";
import Slider from "@react-native-community/slider";

export default function PlayerScreen({ navigation }: any,) {
    const currentSong = usePlayerStore(state => state.currentSong);
    const isPlaying = usePlayerStore(state => state.isPlaying);
    const isRepeat = usePlayerStore(state => state.isRepeat);
    const toggleRepeat = usePlayerStore(state => state.toggleRepeat);
    const next = usePlayerStore(state => state.next);
    const previous = usePlayerStore(state => state.previous);
    const toggle = usePlayerStore(state => state.toggle);
    const position = usePlayerStore(state => state.position);
    const duration = usePlayerStore(state => state.duration);
    const seekTo = usePlayerStore(state => state.seekTo);
    const playScale = useRef(new Animated.Value(1)).current;
    const leftJump = useRef(new Animated.Value(0)).current;
    const rightJump = useRef(new Animated.Value(0)).current;

    const onPlayPress = () => {
        animatePlayButton(playScale);
        toggle()
    };

    const handleLeftJump = () => {
        animateJump(leftJump)
        seekTo(Math.max(position - 10000, 0))
    }
    const handleRightJump = () => {
        animateJump(rightJump)
        seekTo(position + 10000)
    }
    return (
        <ScrollView style={styles.container}>
            {/* HEADER */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <Ionicons name="arrow-back" size={24} color="#000" />
                </TouchableOpacity>
                <Feather name="more-horizontal" size={24} color="#000" />
            </View>

            {/* IMAGE */}
            <Image
                source={{
                    uri: currentSong?.image,
                }}
                style={styles.artwork}
            />

            {/* currentSong INFO */}
            <View style={styles.infoContainer}>
                <Text style={styles.title}>{currentSong?.name}</Text>
                <Text style={styles.subtitle}>{currentSong?.artist}</Text>
            </View>

            {/* SEEK BAR */}
            <View style={styles.progressContainer}>
                <Text style={styles.time}>{formatSongTime(position / 1000)}</Text>
                <Slider
                    style={styles.progressBar}
                    minimumValue={0}
                    maximumValue={duration}
                    value={position}
                    minimumTrackTintColor="#ff8c00"
                    maximumTrackTintColor=""
                    thumbTintColor="#ff8c00"
                    onSlidingComplete={(value) => seekTo(value)}
                />

                <Text style={styles.time}>
                    {formatSongTime(duration / 1000)}
                </Text>

            </View>

            {/* CONTROLS */}
            <View style={styles.controls}>
                <TouchableOpacity onPress={previous} activeOpacity={0.5}>
                    <Ionicons name="play-skip-back" size={26} color="#000" />
                </TouchableOpacity>

                <TouchableOpacity activeOpacity={0.5} onPress={handleLeftJump}>
                    <Animated.View style={{ transform: [{ translateY: leftJump }] }}>
                        <View style={styles.iconWrapper}>
                            <FontAwesome name="rotate-left" size={24} color="#000" />
                            <Text style={styles.rotateText}>10</Text>
                        </View>
                    </Animated.View>
                </TouchableOpacity>

                <TouchableOpacity activeOpacity={1} onPress={onPlayPress}>
                    <Animated.View
                        style={[
                            styles.playButton,
                            { transform: [{ scale: playScale }] },
                        ]}
                    >
                        <Ionicons
                            name={isPlaying ? "pause" : "play"}
                            size={26}
                            color="#fff"
                        />
                    </Animated.View>
                </TouchableOpacity>

                <TouchableOpacity activeOpacity={0.5} onPress={handleRightJump}>
                    <Animated.View style={{ transform: [{ translateY: rightJump }] }}>
                        <TouchableOpacity onPress={() => seekTo(position + 10000)} style={styles.iconWrapper}>
                            <FontAwesome name="rotate-right" size={24} color="#000" />
                            <Text style={styles.rotateText}>10</Text>
                        </TouchableOpacity>
                    </Animated.View>
                </TouchableOpacity>

                <TouchableOpacity onPress={next} activeOpacity={0.5}>
                    <Ionicons name="play-skip-forward" size={26} color="#000" />
                </TouchableOpacity>
            </View>

            {/* BOTTOM ICONS */}
            <View style={styles.bottomIcons}>
                <Feather name="shuffle" size={20} color="#000" />
                <TouchableOpacity onPress={toggleRepeat}>
                    <Feather name="repeat" size={20} color={isRepeat ? "#ff8c00" : "#000"} />
                </TouchableOpacity>
                <MaterialIcons name="cast" size={20} color="#000" />
                <Feather name="list" size={20} color="#000" />
            </View>

            <Text style={styles.lyrics}>Lyrics</Text>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#fff",
        paddingHorizontal: 24,
        paddingTop: 50,
    },

    header: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginBottom: 18,
    },

    artwork: {
        width: "100%",
        height: 380,
        borderRadius: 18,
        marginBottom: 14,
        marginTop: 35
    },

    infoContainer: {
        marginBottom: 10,
    },

    title: {
        fontSize: 22,
        fontWeight: "600",
        textAlign: "center",
        color: "black"
    },

    subtitle: {
        fontSize: 13,
        color: "#777",
        textAlign: "center",
        marginTop: 2,
    },

    progressContainer: {
        flexDirection: "row",
        alignItems: "center",
        marginBottom: 25,
    },

    time: {
        fontSize: 11,
        color: "#777",
        width: 38,
    },

    progressBar: {
        flex: 1,
        height: 4,
        backgroundColor: "#eee",
        borderRadius: 10,
        marginHorizontal: 6,
        justifyContent: "center",
    },

    progressFill: {
        width: "85%",
        height: 4,
        backgroundColor: "#ff8c00",
        borderRadius: 10,
    },

    thumb: {
        position: "absolute",
        left: "85%",
        marginLeft: -5,
        width: 10,
        height: 10,
        borderRadius: 5,
        backgroundColor: "#ff8c00",
    },

    controls: {
        flexDirection: "row",
        justifyContent: "space-around",
        alignItems: "center",
        marginBottom: 25,
    },

    playButton: {
        width: 56,
        height: 56,
        borderRadius: 28,
        backgroundColor: "#ff8c00",
        alignItems: "center",
        justifyContent: "center",
    },

    iconWrapper: {
        width: 42,
        height: 42,
        alignItems: "center",
        justifyContent: "center",
    },

    rotateText: {
        position: "absolute",
        fontSize: 9,
        fontWeight: "600",
    },

    bottomIcons: {
        flexDirection: "row",
        justifyContent: "space-around",
        marginBottom: 6,
    },

    lyrics: {
        textAlign: "center",
        fontSize: 13,
        color: "#555",
        marginTop: 10
    },
});