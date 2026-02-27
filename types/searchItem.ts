export type ImageType = {
    quality: string
    url: string
}

export type Artist = {
    id: string
    name: string
    type: "artist"
    image?: ImageType[]
}

export type Album = {
    id: string
    name: string
    type: "album"
    year?: string
    image?: ImageType[]
}

export type Song = {
    id: string
    name: string
    type: "song"
    duration: number
    year?: string
    image?: ImageType[]
    artists?: {
        primary?: Artist[]
    }
}

export type SearchItem = Song | Artist | Album

export type NormalizedResults = {
    songs: Song[]
    artists: Artist[]
    albums: Album[]
}