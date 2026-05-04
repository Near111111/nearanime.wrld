"use client";

import Image from "next/image";
import Link from "next/link";
import type { AnimeMedia } from "../../overlay/types/anime";

interface TrendingSectionProps {
  items: AnimeMedia[];
}

function getTitle(item: AnimeMedia): string {
  return item.title?.english || item.title?.romaji || "Unknown";
}

function getCover(item: AnimeMedia): string {
  return item.coverImage?.extraLarge || item.coverImage?.large || "";
}

export function TrendingSection({ items }: TrendingSectionProps) {
  if (!items.length) return null;

  return (
    <section className="px-10 md:px-16 lg:px-20 py-10">
      <h2 className="text-xl font-bold text-white mb-5">Trending Now</h2>

      <div className="flex gap-4 overflow-x-auto pb-3 scrollbar-hide">
        {items.map((item) => {
          const cover = getCover(item);
          const title = getTitle(item);
          const isAiring = item.status === "RELEASING";

          return (
            <Link
              key={item.id}
              href={`/anime/${item.id}`}
              className="group flex-shrink-0 w-[155px] cursor-pointer"
            >
              <div className="relative w-full aspect-[2/3] rounded-2xl overflow-hidden bg-[#111] border-2 border-transparent group-hover:border-white/20 transition-all duration-300 group-hover:scale-[1.04] shadow-lg">
                {cover && (
                  <Image
                    src={cover}
                    alt={title}
                    fill
                    sizes="155px"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    unoptimized
                  />
                )}

                {isAiring && (
                  <div className="absolute top-2 left-0 right-0 flex justify-center">
                    <span className="bg-black/75 backdrop-blur-sm text-white text-[10px] font-semibold px-2 py-0.5 rounded-md">
                      New Season
                    </span>
                  </div>
                )}

                {item.format && (
                  <div className="absolute top-2 right-2 bg-[#1a1a2e]/85 backdrop-blur-sm text-[#7ab3f5] text-[9px] font-semibold px-1.5 py-0.5 rounded uppercase">
                    {item.format}
                  </div>
                )}

                <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/80 to-transparent" />
              </div>

              <p className="mt-2 text-white/75 group-hover:text-white text-xs font-medium leading-snug line-clamp-2 transition-colors duration-200">
                {title}
              </p>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
