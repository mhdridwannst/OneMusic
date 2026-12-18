/* eslint-disable @next/next/no-img-element */
import React, { memo, useState } from "react";
import { Song } from "@/types";

interface AlbumCardProps {
  data: Song;
  isCurrentSong: boolean;
  isPlaying: boolean;
  isLiked: boolean;
  onPlay: () => void;
  onToggleLike: (e: React.MouseEvent) => void;

  isInPlaylist?: boolean;
  onTogglePlaylist?: (e: React.MouseEvent) => void;
}

function AlbumCard({
  data,
  isCurrentSong,
  isPlaying,
  isLiked,
  onPlay,
  onToggleLike,
  isInPlaylist = false,
  onTogglePlaylist,
}: AlbumCardProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <div
      onClick={onPlay}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onPlay();
        }
      }}
      role="button"
      tabIndex={0}
      aria-label={`Putar ${data.title} oleh ${data.artist}`}
      className={`group relative flex flex-col gap-2.5 p-3 rounded-2xl cursor-pointer transition-transform transition-colors duration-200 hover:-translate-y-1 active:scale-[0.98] [content-visibility:auto] [contain-intrinsic-size:auto_240px] ${
        isCurrentSong
          ? isPlaying
            ? "bg-white/8 border border-[#22c527]/50 animate-breathing-glow"
            : "bg-white/8 border border-[#22c527]/40 shadow-[0_4px_25px_rgba(34,197,39,0.15)]"
          : "bg-white/3 hover:bg-white/7 border border-white/5 hover:border-white/10"
      }`}
    >
      {/* Cover Image Container with Inner Rim Light */}
      <div className="relative aspect-square w-full overflow-hidden rounded-xl shadow-lg bg-[#16161a] ring-1 ring-inset ring-white/10">
        {!imageError ? (
          <img
            src={data.cover}
            alt={data.title}
            loading="lazy"
            decoding="async"
            onError={() => setImageError(true)}
            className={`w-full h-full object-cover transition-transform duration-300 group-hover:scale-105 ${
              isCurrentSong && isPlaying ? "brightness-90" : ""
            }`}
          />
        ) : (
          <div className="w-full h-full bg-linear-to-br from-neutral-800 to-neutral-900 flex flex-col items-center justify-center p-3 text-center">
            <i className="ri-disc-line text-4xl text-[#22c527] mb-1 opacity-70"></i>
            <span className="text-[10px] text-white/50 font-bold truncate max-w-full">
              {data.title}
            </span>
          </div>
        )}

        {/* Gradient Overlay for Cinematic Depth */}
        <div className="absolute inset-0 bg-linear-to-t from-black/70 via-transparent to-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none" />

        {/* Quick Like Heart Button (Top Right) */}
        <button
          onClick={onToggleLike}
          className={`absolute top-2.5 right-2.5 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-150 z-10 ${
            isLiked
              ? "bg-black/75 text-[#22c527] scale-100 opacity-100 shadow-md shadow-[#22c527]/20"
              : "bg-black/65 text-white/70 hover:text-white opacity-0 group-hover:opacity-100 focus-visible:opacity-100 hover:scale-110"
          }`}
          aria-label={isLiked ? "Hapus dari favorit" : "Tambah ke favorit"}
          title={isLiked ? "Hapus dari Favorit" : "Tambah ke Favorit"}
        >
          <i
            className={`${
              isLiked ? "ri-heart-3-fill text-[#22c527]" : "ri-heart-3-line"
            } text-base`}
          ></i>
        </button>
        {onTogglePlaylist && (
          <button
            onClick={onTogglePlaylist}
            className={`absolute top-2.5 left-2.5 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-150 z-10 ${
              isInPlaylist
                ? "bg-[#22c527] text-black opacity-100 shadow-md shadow-[#22c527]/20"
                : "bg-black/65 text-white/70 hover:text-white opacity-0 group-hover:opacity-100 focus-visible:opacity-100 hover:scale-110"
            }`}
            aria-label="Kelola playlist untuk lagu ini"
            title={isInPlaylist ? "Lagu ada di playlist · Kelola playlist" : "Tambahkan ke playlist"}
          >
            <i
              className={`${
                isInPlaylist ? "ri-play-list-2-fill" : "ri-add-line"
              } text-base`}
            ></i>
          </button>
        )}

        {/* Play / Pause Overlay Icon (Center) */}
        <div
          className={`absolute inset-0 flex items-center justify-center transition-opacity duration-200 pointer-events-none ${
            isCurrentSong
              ? "opacity-100 bg-black/30"
              : "opacity-0 group-hover:opacity-100 bg-black/35"
          }`}
        >
          <div
            className={`w-11 h-11 rounded-full flex items-center justify-center shadow-2xl transition-all ${
              isCurrentSong
                ? "bg-[#22c527] text-black shadow-[0_0_20px_rgba(34,197,39,0.6)]"
                : "bg-white text-black group-hover:scale-105"
            }`}
          >
            {isCurrentSong && isPlaying ? (
              <i className="ri-pause-fill text-2xl"></i>
            ) : (
              <i className="ri-play-fill text-2xl ml-0.5"></i>
            )}
          </div>
        </div>

        {/* Live Audio Equalizer Bars (Bottom Left when Playing) */}
        {isCurrentSong && (
          <div className="absolute bottom-2.5 left-2.5 px-2.5 py-1 rounded-full bg-black/80 backdrop-blur-md flex items-center gap-1 border border-white/10 z-10 shadow-lg">
            <span
              className={`w-1 bg-[#22c527] rounded-full ${
                isPlaying ? "animate-music-bar-1 h-3" : "h-1.5"
              }`}
            ></span>
            <span
              className={`w-1 bg-[#22c527] rounded-full ${
                isPlaying ? "animate-music-bar-2 h-4" : "h-2.5"
              }`}
            ></span>
            <span
              className={`w-1 bg-[#22c527] rounded-full ${
                isPlaying ? "animate-music-bar-3 h-2" : "h-1"
              }`}
            ></span>
          </div>
        )}
      </div>

      {/* Info Text */}
      <div className="flex flex-col gap-0.5 px-0.5">
        <h4
          className={`font-bold text-xs md:text-sm truncate transition-colors ${
            isCurrentSong
              ? "text-[#22c527]"
              : "text-white group-hover:text-[#22c527]"
          }`}
          title={data.title}
        >
          {data.title}
        </h4>
        <div className="flex items-center justify-between text-[11px] text-white/50">
          <p className="truncate max-w-[70%] font-medium" title={data.artist}>
            {data.artist}
          </p>
          {data.genre && (
            <span className="text-[9px] uppercase tracking-wider text-white/40 font-bold px-1.5 py-0.5 bg-white/5 rounded border border-white/5 shrink-0">
              {data.genre.split("/")[0].trim()}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

export default memo(AlbumCard);
