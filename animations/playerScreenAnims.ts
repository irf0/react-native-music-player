import { Animated } from "react-native";

export const animatePlayButton = (playScale: Animated.Value) => {
    Animated.sequence([
        Animated.timing(playScale, {
            toValue: 0.9,
            duration: 100,
            useNativeDriver: true,
        }),
        Animated.timing(playScale, {
            toValue: 1,
            duration: 100,
            useNativeDriver: true,
        }),
    ]).start();
};

export const animateJump = (animValue: Animated.Value) => {
    Animated.sequence([
        Animated.timing(animValue, {
            toValue: -6,
            duration: 100,
            useNativeDriver: true,
        }),
        Animated.spring(animValue, {
            toValue: 0,
            friction: 5,
            useNativeDriver: true,
        }),
    ]).start();
};