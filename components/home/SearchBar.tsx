"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

const TOP_SEARCHES = [
  "Jujutsu Kaisen: The Culling Game",
  "Frieren: Beyond Journey's End",
  "Demon Slayer: Kimetsu no Yaiba",
  "Chainsaw Man the Movie: Reze Arc",
  "One Piece",
  "Jujutsu Kaisen 2nd Season",
  "Attack on Titan",
];

export function SearchBar() {
  const [query, setQuery] = useState("");
  const router = useRouter();

  const handleSearch = () => {
    if (query.trim()) {
      router.push(`/search?q=${encodeURIComponent(query.trim())}`);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") handleSearch();
  };

  return (
    <div className="w-full max-w-md">
      <div className="relative flex items-center">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Search anime..."
          className="w-full bg-[#0d1628]/90 border border-[#1e3a5f]/80 text-white placeholder-[#4a6a8a] rounded-full px-5 py-3 pr-14 text-sm outline-none focus:border-[#3b6fd4]/80 focus:ring-2 focus:ring-[#3b6fd4]/20 transition-all duration-200"
        />
        <button
          onClick={handleSearch}
          className="absolute right-2 w-9 h-9 bg-[#f5c518] hover:bg-[#e6b800] rounded-full flex items-center justify-center transition-colors duration-200"
          aria-label="Search"
        >
          <svg
            className="w-4 h-4 text-black"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2.5}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 1 0 6.5 6.5a7.5 7.5 0 0 0 10.6 10.6z"
            />
          </svg>
        </button>
      </div>

      <div className="mt-4">
        <p className="text-[#8fa8c8] text-xs font-semibold uppercase tracking-widest mb-2">
          Top Search:
        </p>
        <div className="flex flex-wrap gap-x-2">
          {TOP_SEARCHES.map((term) => (
            <button
              key={term}
              onClick={() => {
                setQuery(term);
                router.push(`/search?q=${encodeURIComponent(term)}`);
              }}
              className="text-[#3b6fd4] hover:text-[#f5c518] text-xs leading-6 transition-colors duration-150 text-left"
            >
              {term}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
