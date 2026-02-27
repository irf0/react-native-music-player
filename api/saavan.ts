const BASE_URL = "https://saavn.sumit.co";

export const searchSongs = async (type: string, query: string,) => {
    try {
        const result = await fetch(`${BASE_URL}/api/search/${type}?query=${encodeURIComponent(query)}`)
        const json = await result.json()
        return json?.data?.results ?? []
    } catch (error) {
        console.log("Search Error", error)
        return []
    }
}

export const displaySuggestedSongs = async (id: string) => {
    try {
        const result = await fetch(`${BASE_URL}/api/songs/${id}/suggestions`)
        const json = await result.json()
        return json?.data ?? []
    } catch (error) {
        console.log("Song fetch error", error)
        return []
    }
}

export const displayAllSongs = async (query: string, type: string, page: number) => {
    try {
        const result = await fetch(`${BASE_URL}/api/search/${type}?query=${query}&page=${page}`)
        const json = await result.json()
        return json?.data?.results ?? []
    } catch (error) {
        console.log("Song fetch error", error)
        return []
    }
}