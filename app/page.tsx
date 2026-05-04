import { fetchHomeFast } from "../overlay/lib/api";
import { HeroSection } from "../components/home/HeroSection";
import type { AnimeMedia } from "../overlay/types/anime";

/** Merge and deduplicate anime lists by id */
function mergeAnime(...lists: (AnimeMedia[] | undefined)[]): AnimeMedia[] {
  const seen = new Set<number>();
  const result: AnimeMedia[] = [];
  for (const list of lists) {
    if (!Array.isArray(list)) continue;
    for (const item of list) {
      if (!item?.id || seen.has(item.id)) continue;
      if (!item.coverImage?.large && !item.coverImage?.medium) continue;
      seen.add(item.id);
      result.push(item);
    }
  }
  return result;
}

export default async function HomePage() {
  const data = await fetchHomeFast();

  const animeItems = mergeAnime(
    data?.trending?.media,
    data?.seasonal?.media,
    data?.monthly?.media,
    data?.spotlight,
    data?.topAnime?.media,
  );

  return <HeroSection animeItems={animeItems} />;
}
