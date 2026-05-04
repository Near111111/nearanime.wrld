"use client";

import { useEffect, useState, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import type { AnimeMedia } from "../../overlay/types/anime";

interface SpotlightSectionProps {
  items: AnimeMedia[];
}

function stripHtml(html: string): string {
  return html
    .replace(/<[^>]*>/g, "")
    .replace(/&[^;]+;/g, " ")
    .trim();
}

function getTitle(item: AnimeMedia): string {
  return (
    item.title?.english || item.title?.romaji || item.title?.native || "Unknown"
  );
}

function getBanner(item: AnimeMedia): string {
  return (
    item.bannerImage ||
    item.coverImage?.extraLarge ||
    item.coverImage?.large ||
    ""
  );
}

function getDescription(item: AnimeMedia): string {
  const raw = item.description || "";
  const clean = stripHtml(raw);
  return clean.length > 220 ? clean.slice(0, 220) + "…" : clean;
}

function getGenres(item: AnimeMedia): string[] {
  const raw = item.genres as unknown;
  if (Array.isArray(raw)) return (raw as string[]).slice(0, 3);
  if (typeof raw === "string" && raw.trim())
    return raw
      .split(",")
      .map((g) => g.trim())
      .filter(Boolean)
      .slice(0, 3);
  return [];
}

export function SpotlightSection({ items }: SpotlightSectionProps) {
  const [current, setCurrent] = useState(0);
  const [fading, setFading] = useState(false);

  const goTo = useCallback(
    (idx: number) => {
      if (idx === current) return;
      setFading(true);
      setTimeout(() => {
        setCurrent(idx);
        setFading(false);
      }, 400);
    },
    [current],
  );

  useEffect(() => {
    if (items.length <= 1) return;
    const timer = setInterval(() => {
      goTo((current + 1) % items.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [current, items.length, goTo]);

  if (!items.length) return null;

  const item = items[current];
  const banner = getBanner(item);
  const title = getTitle(item);
  const description = getDescription(item);
  const genres = getGenres(item);

  return (
    <section className="relative w-full h-[70vh] min-h-[520px] overflow-hidden">
      {/* Banner */}
      <div
        className="absolute inset-0 transition-opacity duration-500"
        style={{ opacity: fading ? 0 : 1 }}
      >
        {banner ? (
          <Image
            src={banner}
            alt={title}
            fill
            priority
            unoptimized
            className="object-cover object-top"
          />
        ) : (
          <div className="w-full h-full bg-[#111]" />
        )}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a] via-[#0a0a0a]/70 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div
        className="relative z-10 flex flex-col justify-end h-full px-10 md:px-16 lg:px-20 pb-14 max-w-2xl transition-opacity duration-500"
        style={{ opacity: fading ? 0 : 1 }}
      >
        {genres.length > 0 && (
          <div className="flex gap-2 mb-3">
            {genres.map((g) => (
              <span
                key={g}
                className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-white/10 text-white/70 border border-white/10"
              >
                {g}
              </span>
            ))}
          </div>
        )}

        <h1 className="text-4xl md:text-5xl font-extrabold text-white leading-tight mb-3 drop-shadow-lg">
          {title}
        </h1>

        {description && (
          <p className="text-sm text-white/70 leading-relaxed mb-6 max-w-lg">
            {description}
          </p>
        )}

        <div className="flex items-center gap-3">
          <Link
            href={`/anime/${item.id}`}
            className="flex items-center gap-2 bg-white hover:bg-white/90 text-black font-bold text-sm px-6 py-2.5 rounded-full transition-all duration-200 shadow-lg active:scale-95"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
              <path d="M8 5v14l11-7z" />
            </svg>
            Play
          </Link>
          <Link
            href={`/anime/${item.id}`}
            className="flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white text-sm font-medium px-6 py-2.5 rounded-full transition-all duration-200 backdrop-blur-sm"
          >
            More Info
          </Link>
        </div>
      </div>

      {/* Dot indicators */}
      {items.length > 1 && (
        <div className="absolute bottom-6 left-10 md:left-16 lg:left-20 z-10 flex gap-2">
          {items.slice(0, 10).map((_, idx) => (
            <button
              key={idx}
              onClick={() => goTo(idx)}
              className={`transition-all duration-300 rounded-full ${
                idx === current
                  ? "w-6 h-2 bg-white"
                  : "w-2 h-2 bg-white/30 hover:bg-white/60"
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      )}
    </section>
  );
}
