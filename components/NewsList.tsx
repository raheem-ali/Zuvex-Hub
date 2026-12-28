"use client";
import { useState } from "react";
import type { NewsItem } from "../lib/content";
import NewsCard from "./NewsCard";

export default function NewsList({ news }: { news: NewsItem[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const q = query.trim().toLowerCase();
  const shown = news.filter(
    (n) => (category === "All" || (n.category ?? "News") === category) && `${n.title} ${n.summary}`.toLowerCase().includes(q),
  );

  return (
    <div className="container news-page">
      <div className="news-tools">
        <input type="search" aria-label="Search" placeholder="Search news and events…" value={query} onChange={(e) => setQuery(e.target.value)} />
        <select aria-label="Category" value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="All">All</option>
          <option value="News">News</option>
          <option value="Event">Events</option>
        </select>
      </div>
      {shown.length ? (
        <div className="news-grid">{shown.map((n) => <NewsCard key={n.id} n={n} />)}</div>
      ) : (
        <p>No news or events found.</p>
      )}
    </div>
  );
}
