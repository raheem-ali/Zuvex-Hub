import type { ServiceItem, TeamItem } from "../components/Homepage";
import type { PublicationItem } from "../components/Publicationspage";

import type { StatRow } from "../components/StatsProvider";

const API_URL = process.env.API_URL ?? "http://localhost:8000/api";

// Returns null if Laravel can't be reached, so the page can fall back to defaults.
async function getList<T>(path: string): Promise<T[] | null> {
  try {
    const res = await fetch(`${API_URL}/${path}`, {
      headers: { Accept: "application/json" },
      next: { revalidate: 60 }, // also refreshed instantly when the dashboard saves
    });
    if (!res.ok) return null;
    return (await res.json()) as T[];
  } catch {
    return null;
  }
}

export const getServices = () => getList<ServiceItem>("services");
export const getTeam = () => getList<TeamItem>("team");
export const getPublications = () => getList<PublicationItem>("publications");
export const getStats = () => getList<StatRow>("stats");
export const getMembers = () => getList<MemberItem>("members");
export const getNews = () => getList<NewsItem>("news");

export type MemberItem = {
  id: number; name: string; role: string; field: string; photo_url: string | null;
  linkedin_url: string | null; scholar_url: string | null; researchgate_url: string | null;
};
export type NewsItem = {
  category?: "News" | "Event";
  id: number; title: string; summary: string; body: string | null; published_on: string;
  link_url: string | null; image_url: string | null;
};

export async function getNewsItem(id: string): Promise<NewsItem | null> {
  try {
    const res = await fetch(`${API_URL}/news/${encodeURIComponent(id)}`, {
      headers: { Accept: "application/json" },
      next: { revalidate: 60 },
    });
    return res.ok ? ((await res.json()) as NewsItem) : null;
  } catch {
    return null;
  }
}

export const newsDate = (d: string) =>
  new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
