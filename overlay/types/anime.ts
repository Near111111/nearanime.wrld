export interface AnimeTitle {
  romaji: string | null;
  english: string | null;
  native: string | null;
}

export interface AnimeCoverImage {
  large: string | null;
  medium?: string | null;
  extraLarge?: string | null;
  color?: string | null;
}

export interface AnimeMedia {
  id: number;
  title: AnimeTitle;
  coverImage: AnimeCoverImage;
  bannerImage?: string | null;
  description?: string | null;
  episodes?: number | null;
  format?: string | null;
  status?: string | null;
  averageScore?: number | null;
  genres?: string[];
  seasonYear?: number | null;
}

export interface HomeFastPayload {
  spotlight: AnimeMedia[];
  latestEpisodes: AnimeMedia[];
  trending: { media: AnimeMedia[] };
  seasonal: { media: AnimeMedia[] };
  monthly: { media: AnimeMedia[] };
  topAnime: { media: AnimeMedia[] };
}
