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
  id: number; title: string; summary: string; body: string | null; published_on: string;
  link_url: string | null; image_url: string | null; category?: "News" | "Event";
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

export type Slide = {
  id: number; title: string; subtitle: string | null; image_url: string | null;
  btn_label: string | null; btn_url: string | null; btn2_label: string | null; btn2_url: string | null;
  card_image_url: string | null; card_badge: string | null; card_title: string | null;
  card_location: string | null; card_price: string | null; card_note: string | null;
};
export type PageContent = { key: string; title: string | null; subtitle: string | null; image_url: string | null };
export type Review = { id: number; name: string; role: string | null; service: string | null; message: string; rating: number };

export const getSlides = () => getList<Slide>("slides");
export const getPages = () => getList<PageContent>("pages");
export const getReviews = () => getList<Review>("reviews");
