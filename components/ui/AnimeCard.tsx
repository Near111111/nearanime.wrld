"use client";

import Image from "next/image";
import Link from "next/link";
import type { AnimeMedia } from "../../overlay/types/anime";
import {
  getAnimeTitle,
  getAnimeCover,
  formatScore,
} from "../../overlay/lib/utils";

interface AnimeCardProps {
  anime: AnimeMedia;
}

function getAccentBorder(id: number): { border: string; glow: string } | null {
  const mod = id % 10;
  if (mod === 0 || mod === 3) {
    return {
      border: "border-[#e879a0]",
      glow: "group-hover:shadow-[0_0_24px_rgba(232,121,160,0.55)]",
    };
  }
  if (mod === 7) {
    return {
      border: "border-[#38bdf8]",
      glow: "group-hover:shadow-[0_0_24px_rgba(56,189,248,0.55)]",
    };
  }
  return null;
}

export function AnimeCard({ anime }: AnimeCardProps) {
  const title = getAnimeTitle(anime);
  const cover = getAnimeCover(anime);
  const accent = getAccentBorder(anime.id);

  return (
    <Link
      href={`/anime/${anime.id}`}
      className="group relative flex-shrink-0 w-full cursor-pointer select-none"
    >
      <div
        className={[
          "relative w-full aspect-[2/3] rounded-xl overflow-hidden bg-[#0d1628]",
          "shadow-md shadow-black/60",
          "border-2 transition-all duration-300",
          accent
            ? `${accent.border} ${accent.glow}`
            : "border-transparent group-hover:border-[#3b6fd4]/60 group-hover:shadow-[0_0_16px_rgba(59,111,212,0.35)]",
          "group-hover:scale-[1.03]",
        ].join(" ")}
      >
        <Image
          src={cover}
          alt={title}
          fill
          sizes="(max-width: 768px) 33vw, 20vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          unoptimized
        />

        {anime.averageScore != null && anime.averageScore > 0 && (
          <div className="absolute top-1.5 left-1.5 flex items-center gap-0.5 bg-black/70 backdrop-blur-sm text-[#f5c518] text-[10px] font-bold px-1.5 py-0.5 rounded z-10">
            <span>★</span>
            <span>{formatScore(anime.averageScore)}</span>
          </div>
        )}

        {anime.format && (
          <div className="absolute top-1.5 right-1.5 bg-[#1a3060]/85 backdrop-blur-sm text-[#7ab3f5] text-[9px] font-semibold px-1 py-0.5 rounded uppercase tracking-wide z-10">
            {anime.format}
          </div>
        )}

        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/85 to-transparent" />

        <div className="absolute inset-x-0 bottom-0 p-2 translate-y-1 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-200 z-10">
          <p className="text-white text-[10px] font-semibold leading-tight line-clamp-2">
            {title}
          </p>
        </div>
      </div>
    </Link>
  );
}
