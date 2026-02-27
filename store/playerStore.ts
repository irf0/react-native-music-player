import { create } from "zustand";
import { Audio } from "expo-av";
import { PlayerState, Song } from "../types/playerStore";


export const usePlayerStore = create<PlayerState>((set, get) => ({
    currentSong: null,
    isPlaying: false,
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
            newSound.setOnPlaybackStatusUpdate((status) => {
                if (!status.isLoaded) return;

                set({
                    isPlaying: status.isPlaying,
                    position: status.positionMillis,
                    duration: status.durationMillis ?? 0,
                    isBuffering: status.isBuffering,
                });

                if (status.didJustFinish) {
                    set({ isPlaying: false });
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
}

))