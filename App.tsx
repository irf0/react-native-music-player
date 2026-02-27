import { NavigationContainer } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import RootNavigator from './navigation/RootNavigator';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { useEffect } from 'react';
import { Audio } from "expo-av";
import MiniPlayer from './components/MiniPlayer';
import { usePlayerStore } from './store/playerStore';

export default function App() {
  const initAudioMode = usePlayerStore(state => state.initAudioMode);
  const loadQueue = usePlayerStore(state => state.loadQueueFromLocalStorage);

  useEffect(() => {
    const init = async () => {
      await initAudioMode();
      await loadQueue();
    };

    init();
  }, []);

  useEffect(() => {
    const setupAudio = async () => {
      await Audio.setAudioModeAsync({
        staysActiveInBackground: true,
        playsInSilentModeIOS: true,
        shouldDuckAndroid: true,
        interruptionModeIOS: 1,
        interruptionModeAndroid: 1,
      });
    };

    setupAudio();
  }, []);

  return (
    <GestureHandlerRootView>
      <NavigationContainer>
        <RootNavigator />
        <MiniPlayer />
      </NavigationContainer>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
