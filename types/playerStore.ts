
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
    isRepeat: boolean
    isPlaying: boolean;
    sound: any | null,
    position: number,
    duration: number,
    isBuffering: boolean,
    seekTo: any,
    queue: any,
    currentIndex: number,


    setCurrentSong: (song: Song) => void;
    play: () => void;
    pause: () => void;
    toggle: () => void;
    setQueue: (songs: Song[], startIndex?: number) => Promise<void>;
    next: () => Promise<void>;
    previous: () => Promise<void>;
    saveQueueToLocalStorage: () => Promise<void>;
    loadQueueFromLocalStorage: () => Promise<void>;
    initAudioMode: () => Promise<void>;
    toggleRepeat: () => void;
};