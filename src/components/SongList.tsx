import React, { memo, useMemo, useState } from "react";
import { Song } from "@/types";
import AlbumCard from "@/components/AlbumCard";

interface SongListProps {
  songs: Song[];
  currentSong: Song | null;
  isPlaying: boolean;
  likedSongs: number[];
  onPlay: (song: Song) => void;
  onToggleLike: (song: Song) => void;
  playlistSongIds: number[];
  onTogglePlaylist: (song: Song) => void;
}

const PAGE_SIZE = 40;

function SongList({
  songs,
  currentSong,
  isPlaying,
  likedSongs,
  onPlay,
  onToggleLike,
  playlistSongIds,
  onTogglePlaylist,
}: SongListProps) {
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const likedSet = useMemo(() => new Set(likedSongs), [likedSongs]);
  const playlistSet = useMemo(() => new Set(playlistSongIds), [playlistSongIds]);

  const effectiveLimit = songs.length <= PAGE_SIZE ? songs.length : visibleCount;
  const visibleSongs = useMemo(
    () => songs.slice(0, effectiveLimit),
    [songs, effectiveLimit],
  );
  const remainingCount = Math.max(0, songs.length - visibleSongs.length);

  return (
    <div>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3.5 md:gap-4">
        {visibleSongs.map((song) => (
          <AlbumCard
            key={song.id}
            data={song}
            isCurrentSong={currentSong?.id === song.id}
            isPlaying={isPlaying}
            isLiked={likedSet.has(song.id)}
            onPlay={() => onPlay(song)}
            onToggleLike={(e) => {
              e.stopPropagation();
              onToggleLike(song);
            }}
            isInPlaylist={playlistSet.has(song.id)}
            onTogglePlaylist={(e) => {
              e.stopPropagation();
              onTogglePlaylist(song);
            }}
          />
        ))}
      </div>

      {remainingCount > 0 && (
        <div className="mt-6 flex justify-center">
          <button
            type="button"
            onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-2.5 text-xs font-bold text-white/85 transition hover:border-[#22c527]/40 hover:bg-white/10 hover:text-white active:scale-95"
          >
            <i className="ri-arrow-down-line text-sm text-[#22c527]" aria-hidden="true" />
            Tampilkan {Math.min(PAGE_SIZE, remainingCount)} lagu lagi ({remainingCount} tersisa)
          </button>
        </div>
      )}
    </div>
  );
}

export default memo(SongList);
