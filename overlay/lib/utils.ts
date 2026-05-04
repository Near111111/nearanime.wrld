import type { AnimeMedia } from "../types/anime";

export function getAnimeTitle(anime: AnimeMedia): string {
  return (
    anime.title?.english ??
    anime.title?.romaji ??
    anime.title?.native ??
    "Unknown Title"
  );
}

export function getAnimeCover(anime: AnimeMedia): string {
  return (
    anime.coverImage?.extraLarge ??
    anime.coverImage?.large ??
    anime.coverImage?.medium ??
    "/placeholder-cover.jpg"
  );
}

export function formatScore(score: number | null | undefined): string {
  if (!score) return "N/A";
  return (score / 10).toFixed(1);
}
