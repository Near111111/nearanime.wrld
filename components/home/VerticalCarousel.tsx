"use client";

import { useRef, useEffect, useState } from "react";
import type { AnimeMedia } from "../../overlay/types/anime";
import { AnimeCard } from "../ui/AnimeCard";

interface VerticalCarouselProps {
  items: AnimeMedia[];
  speed?: number;
}

export function VerticalCarousel({ items, speed = 40 }: VerticalCarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [isPaused, setIsPaused] = useState(false);
  const posRef = useRef(0);
  const rafRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number | null>(null);

  const doubled = [...items, ...items];

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const totalHeight = track.scrollHeight / 2;

    const animate = (timestamp: number) => {
      if (lastTimeRef.current === null) lastTimeRef.current = timestamp;
      const delta = (timestamp - lastTimeRef.current) / 1000;
      lastTimeRef.current = timestamp;

      if (!isPaused) {
        posRef.current += speed * delta;
        if (posRef.current >= totalHeight) {
          posRef.current -= totalHeight;
        }
        track.style.transform = `translateY(-${posRef.current}px)`;
      }

      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      lastTimeRef.current = null;
    };
  }, [isPaused, speed]);

  return (
    <div
      className="relative overflow-hidden h-full"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div
        ref={trackRef}
        className="flex flex-col gap-1.5 will-change-transform"
      >
        {doubled.map((anime, i) => (
          <AnimeCard key={`${anime.id}-${i}`} anime={anime} />
        ))}
      </div>
    </div>
  );
}
