import type { HomeFastPayload } from "../types/anime";

const BACKEND_BASE_URL =
  process.env.NEXT_PUBLIC_BACKEND_URL ?? "http://localhost:3001/api";

export async function fetchHomeFast(): Promise<HomeFastPayload | null> {
  try {
    const res = await fetch(`${BACKEND_BASE_URL}/anilist/home-fast`, {
      next: { revalidate: 120 },
    });
    if (!res.ok) return null;
    return res.json();
  } catch {
    return null;
  }
}

export async function fetchTrending(page = 1, perPage = 20) {
  try {
    const res = await fetch(
      `${BACKEND_BASE_URL}/anilist/trending?page=${page}&limit=${perPage}`,
      { next: { revalidate: 300 } },
    );
    if (!res.ok) return null;
    return res.json();
  } catch {
    return null;
  }
}
