//Normalised api data just the required portion for state
export const normalizedSongDataForDispatch = (apiSong: any) => ({
    id: apiSong.id,
    name: apiSong.name,
    artist: apiSong.artists?.primary?.[0]?.name ?? "Unknown Artist",
    image: apiSong.image?.[apiSong.image.length - 1]?.url,
    uri: apiSong.downloadUrl?.[apiSong.downloadUrl.length - 1]?.url,
    duration: apiSong.duration,
});