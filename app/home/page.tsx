import { fetchHomeFast } from "../../overlay/lib/api";
import { SpotlightSection } from "../../components/home/SpotlightSection";
import { TrendingSection } from "../../components/home/TrendingSection";

export default async function HomePage() {
  const data = await fetchHomeFast();

  const spotlight = Array.isArray(data?.spotlight) ? data.spotlight : [];
  const trending = Array.isArray(data?.trending?.media)
    ? data.trending.media
    : [];

  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white pt-16">
      <SpotlightSection items={spotlight} />
      <TrendingSection items={trending} />
    </main>
  );
}
