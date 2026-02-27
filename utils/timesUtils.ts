export const formatSongTime = (totalSeconds: number | undefined | null): string => {
    if (!totalSeconds || isNaN(totalSeconds)) return "00:00";

    const hrs = Math.floor(totalSeconds / 3600);
    const mins = Math.floor((totalSeconds % 3600) / 60);
    const secs = Math.floor(totalSeconds % 60);

    const mm = mins.toString().padStart(2, '0');
    const ss = secs.toString().padStart(2, '0');

    return hrs > 0 ? `${hrs}:${mm}:${ss}` : `${mm}:${ss}`;
};