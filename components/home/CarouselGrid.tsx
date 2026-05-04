"use client";

import type { AnimeMedia } from "../../overlay/types/anime";
import { VerticalCarousel } from "./VerticalCarousel";

interface CarouselGridProps {
  items: AnimeMedia[];
}

function chunkArray<T>(arr: T[], size: number): T[][] {
  const chunks: T[][] = [];
  for (let i = 0; i < arr.length; i += size) {
    chunks.push(arr.slice(i, i + size));
  }
  return chunks;
}

export function CarouselGrid({ items }: CarouselGridProps) {
  if (!items.length) return null;

  const perColumn = Math.ceil(items.length / 3);
  const columns = chunkArray(items, perColumn);
  const speeds = [35, 50, 42];

  return (
    <div className="flex gap-1.5 h-full">
      {columns.map((col, idx) => (
        <div
          key={idx}
          className="flex-1"
          style={{ marginTop: idx === 1 ? "-60px" : idx === 2 ? "-30px" : "0" }}
        >
          <VerticalCarousel
            items={col.length >= 6 ? col : [...col, ...col, ...col]}
            speed={speeds[idx]}
          />
        </div>
      ))}
    </div>
  );
}
