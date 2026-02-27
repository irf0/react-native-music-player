import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons, SimpleLineIcons } from "@expo/vector-icons";
import HomeScreen from "../screens/HomeScreen";
import QueueScreen from "../screens/QueueScreen";
import PlayerScreen from "../screens/player/PlayerScreen";
import SettingsScreen from "../screens/settings/SettingsScreen";
import FavouritesScreen from "../screens/FavouritesScreen";

const Tab = createBottomTabNavigator();

export default function TabNavigator() {
    return (
        <Tab.Navigator screenOptions={{ headerShown: false }}>
            <Tab.Screen
                name="HomeTab"
                component={HomeScreen}
                options={{
                    title: "Home",
                    tabBarIcon: ({ color, size }) => (
                        <Ionicons name="home-outline" size={size} color={color} />
                    ),
                }}
            />

            <Tab.Screen
                name="Favorites"
                component={FavouritesScreen}
                options={{
                    title: "Favourites",
                    tabBarIcon: ({ color, size }) => (
                        <Ionicons name="heart-outline" size={size} color={color} />
                    ),
                }}
            />

            <Tab.Screen
                name="Playlists"
                component={PlayerScreen}
                options={{
                    title: "Player",
                    tabBarIcon: ({ color }) => (
                        <SimpleLineIcons name="playlist" size={18} color={color} />
                    ),
                }}
            />

            <Tab.Screen
                name="Settings"
                component={SettingsScreen}
                options={{
                    title: "Settings",
                    tabBarIcon: ({ color, size }) => (
                        <Ionicons name="settings-outline" size={size} color={color} />
                    ),
                }}
            />
        </Tab.Navigator>
    );
}