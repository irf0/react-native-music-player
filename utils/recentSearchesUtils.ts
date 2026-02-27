import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useState } from "react";

export const searchHistory = () => {
    const [recentSearches, setRecentSearches] = useState<string[]>([]);

    //load
    useEffect(() => {
        const load = async () => {
            const stored = await AsyncStorage.getItem('recent-search');
            if (stored) setRecentSearches(JSON.parse(stored));
        };
        load();
    }, [])

    //add 
    const addToHistory = async (term: string) => {
        if (!term.trim()) return;
        const filtered = recentSearches.filter(item => item !== term);
        const newSearch = [term, ...filtered].slice(0, 10);

        setRecentSearches(newSearch);
        await AsyncStorage.setItem('recent-search', JSON.stringify(newSearch));
    };

    //remove one
    const removeItem = async (term: string) => {
        const newHistory = recentSearches.filter(item => item !== term);
        setRecentSearches(newHistory);
        await AsyncStorage.setItem('recent-search', JSON.stringify(newHistory));
    };

    //remove all
    const clearAll = async () => {
        setRecentSearches([]);
        await AsyncStorage.removeItem('recent-search');
    };

    return { recentSearches, addToHistory, removeItem, clearAll }

}
