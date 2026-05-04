import Image from "next/image";
import Link from "next/link";
import type { AnimeMedia } from "../../overlay/types/anime";
import { CarouselGrid } from "./CarouselGrid";
import { SearchBar } from "./SearchBar";

interface HeroSectionProps {
  animeItems: AnimeMedia[];
}

export function HeroSection({ animeItems }: HeroSectionProps) {
  return (
    <section className="relative min-h-screen flex overflow-hidden bg-[#0a0a0a]">
      {/* Left: Hero content — fixed width, vertically centered */}
      <div className="relative z-10 flex flex-col justify-center px-10 md:px-16 lg:px-20 w-full md:w-[480px] lg:w-[520px] shrink-0 pt-20 pb-10">
        {/* Logo — links to /home */}
        <div className="mb-8">
          <Link href="/home">
            <Image
              src="/near.png"
              alt="NearAnime"
              width={260}
              height={72}
              priority
              style={{ width: "260px", height: "auto" }}
              className="object-contain object-left"
            />
          </Link>
        </div>

        {/* Search */}
        <SearchBar />

        {/* CTA buttons */}
        <div className="flex items-center gap-3 mt-8">
          {/* Watch Anime — links to /home */}
          <Link
            href="/home"
            className="flex items-center gap-2 bg-[#f5c518] hover:bg-[#e6b800] text-black font-bold text-sm px-6 py-3 rounded-full transition-all duration-200 hover:shadow-[0_0_20px_rgba(245,197,24,0.4)] active:scale-95"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
              <path d="M8 5v14l11-7z" />
            </svg>
            Watch Anime
          </Link>
          <Link
            href="/sign-in"
            className="flex items-center gap-2 bg-[#111111] hover:bg-[#1a1a1a] border border-[#ffffff18] hover:border-[#ffffff30] text-[#c0cfe0] hover:text-white text-sm font-medium px-6 py-3 rounded-full transition-all duration-200"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z"
              />
            </svg>
            Sign In
          </Link>
        </div>
      </div>

      {/* Right: Vertical carousel grid */}
      <div className="hidden md:block relative flex-1 overflow-hidden">
        {/* Blue atmospheric glow */}
        <div
          className="absolute inset-0 z-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 70% 60% at 50% 50%, rgba(59, 111, 212, 0.18) 0%, rgba(30, 58, 95, 0.10) 50%, transparent 100%)",
          }}
        />
        {/* Left fade */}
        <div className="absolute left-0 top-0 bottom-0 w-40 bg-gradient-to-r from-[#0a0a0a] to-transparent z-10 pointer-events-none" />
        {/* Top fade */}
        <div className="absolute top-0 left-0 right-0 h-24 bg-gradient-to-b from-[#0a0a0a] to-transparent z-10 pointer-events-none" />
        {/* Bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#0a0a0a] to-transparent z-10 pointer-events-none" />

        <div className="h-screen">
          <CarouselGrid items={animeItems} />
        </div>
      </div>
    </section>
  );
}
