import { create } from "zustand";
import { Audio, InterruptionModeAndroid, InterruptionModeIOS } from "expo-av";
import { PlayerState, Song } from "../types/playerStore";
import AsyncStorage from "@react-native-async-storage/async-storage";


export const usePlayerStore = create<PlayerState>((set, get) => ({
    queue: [] as Song[],
    currentIndex: -1,

    currentSong: null,
    isPlaying: false,
    isRepeat: false,
    sound: null as Audio.Sound | null, //expo audio instance
    position: 0,
    duration: 0,
    isBuffering: false,

    setCurrentSong: async (song: Song) => {
        const { sound } = get();

        // unload old song
        if (sound) {
            await sound.unloadAsync();
        }

        const newSound = new Audio.Sound();
        try {
            await newSound.loadAsync(
                { uri: song?.uri },
                { shouldPlay: false }
            );

            // listen to playback status 
            newSound.setOnPlaybackStatusUpdate(async (status) => {
                if (!status.isLoaded) return;

                set({
                    isPlaying: status.isPlaying,
                    position: status.positionMillis,
                    duration: status.durationMillis ?? 0,
                    isBuffering: status.isBuffering,
                });

                if (status.didJustFinish) {
                    const { isRepeat } = get()
                    if (isRepeat) {
                        await get().seekTo(0)
                        await get().play()
                        return
                    }
                    await get().next();
                }
            });

            set({
                currentSong: song,
                sound: newSound,
                isPlaying: false,
            });
        } catch (error) {
            console.log("LOAD ERROR", error);
        }

    },

    play: async () => {
        const { sound } = get()
        await sound.playAsync()
    },

    pause: async () => {
        const { sound } = get()
        await sound.pauseAsync()
    },

    toggle: async () => {
        const { isPlaying, play, pause } = get();
        isPlaying ? pause() : play();
    },

    seekTo: async (millis: number) => {
        const { sound } = get();
        await sound.setPositionAsync(millis);
    },
    toggleRepeat: async () => {
        const { isRepeat } = get()
        set({ isRepeat: !isRepeat });
    },

    //QUEUE
    setQueue: async (songs: Song[], startIndex = 0) => {
        if (!songs.length) return;
        set({
            queue: songs,
            currentIndex: startIndex,
        });
        await get().saveQueueToLocalStorage();
        const song = songs[startIndex];
        await get().setCurrentSong(song);
    },

    previous: async () => {
        const { queue, currentIndex, position } = get();
        if (queue.length === 0) return;
        const prevIndex = currentIndex - 1;
        if (prevIndex < 0) {
            return;
        }
        set({ currentIndex: prevIndex });
        const prevSong = queue[prevIndex];
        await get().saveQueueToLocalStorage();
        await get().setCurrentSong(prevSong);
        await get().play();
    },

    next: async () => {
        const { queue, currentIndex } = get();
        if (queue.length === 0) return;
        const nextIndex = currentIndex + 1;
        if (nextIndex >= queue.length) {
            return;
        }
        set({ currentIndex: nextIndex });
        const nextSong = queue[nextIndex];
        await get().saveQueueToLocalStorage();
        await get().setCurrentSong(nextSong);
        await get().play();
    },

    saveQueueToLocalStorage: async () => {
        const { queue, currentIndex } = get();
        try {
            await AsyncStorage.setItem(
                "player_queue",
                JSON.stringify({ queue, currentIndex })
            );
        } catch (error) {
            console.log("SAVE ERROR", error);
        }
    },

    loadQueueFromLocalStorage: async () => {
        try {
            const data = await AsyncStorage.getItem("player_queue");
            // console.log("RAW STORAGE DATA", data);
            if (!data) return;
            const { queue, currentIndex } = JSON.parse(data);
            // console.log("RESTORED QUEUE", queue, currentIndex);
            set({ queue, currentIndex });
            if (queue.length > 0 && currentIndex >= 0) {
                await get().setCurrentSong(queue[currentIndex]);
            }
        } catch (error) {
            console.log("LOAD ERROR", error);
        }
    },

    //Background working
    initAudioMode: async () => {
        try {
            await Audio.setAudioModeAsync({
                allowsRecordingIOS: false,
                staysActiveInBackground: true,
                playsInSilentModeIOS: true,
                interruptionModeIOS: InterruptionModeIOS.DoNotMix,
                interruptionModeAndroid: InterruptionModeAndroid.DoNotMix,
                shouldDuckAndroid: false,
                playThroughEarpieceAndroid: false,
            });
        } catch (error) {
            console.log("AUDIO MODE ERROR", error);
        }
    },
}

))