import { createNativeStackNavigator } from '@react-navigation/native-stack'
import PlayerScreen from '../screens/player/PlayerScreen'
import QueueScreen from '../screens/QueueScreen'
import TabNavigator from './TabNavigator'
import SearchScreen from '../screens/SearchScreen'
import { RootStackParamList } from '../types/navigation'

const Stack = createNativeStackNavigator<RootStackParamList>()

export default function RootNavigator() {
    return (

        <Stack.Navigator initialRouteName='Tabs'>
            <Stack.Screen name="Tabs" component={TabNavigator} options={{ headerShown: false }} />
            <Stack.Screen name='Search' component={SearchScreen} options={{ headerShown: false }} />
            <Stack.Screen name='Player' component={PlayerScreen} options={{ headerShown: false }} />
            <Stack.Screen name='Queue' component={QueueScreen} />
        </Stack.Navigator>
    )
}