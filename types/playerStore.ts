
export type Song = {
    id: string;
    name: string;
    artist: string;
    image: string;
    uri: string;
    duration: number;
};

export type PlayerState = {
    currentSong: Song | null;
    isPlaying: boolean;
    sound: any | null,
    position: number,
    duration: number,
    isBuffering: boolean,
    seekTo: any

    setCurrentSong: (song: Song) => void;
    play: () => void;
    pause: () => void;
    toggle: () => void;
};