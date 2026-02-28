# Music Player – React Native Assignment

A music streaming app built using React Native (Expo) + TypeScript, integrating the JioSaavn API.

### Setup : 
1. git clone https://github.com/irf0/react-native-music-player.git 
2. npm install
3. npx expo start

### To build APK:
eas build -p android

### Tech Stack:
* React Native (Expo) + TypeScript
* React Navigation v6
* Zustand (Global state)
* AsyncStorage (Queue persistence)
* Expo AV (Audio playback)

### Key Features:
* Search songs with pagination
* Full Player (play/pause, next/prev, seek bar)
* Persistent Mini Player (synced with Full Player)
* Queue (persisted locally)
* Background playback support
* Repeat Current Song 

### Architecture:
* Single global store (Zustand) for playback state
* One shared audio instance across the app using expo-av
* Mini Player and Full Player subscribe to the same state
* Queue persisted using AsyncStorage

### Trade-offs:
* Used AsyncStorage for simplicity
* Kept logic minimal to avoid over-engineering
* Focused on state sync and playback stability
