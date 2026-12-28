"use client";
import { useState } from "react";
import NewsCard from "./NewsCard";
import type { NewsItem } from "../lib/content";

export default function NewsList({ news, type }: { news: NewsItem[]; type: string }) {
  const [q, setQ] = useState("");
  const [filter, setFilter] = useState(type);
  const list = news.filter((n) => (filter === "All" || (n.category ?? "News") === filter) && `${n.title} ${n.summary}`.toLowerCase().includes(q.toLowerCase()));
  return (
    <section className="section">
      <div className="container">
        <div className="tools">
          <input placeholder="Search news and events..." value={q} onChange={(e) => setQ(e.target.value)} />
          {["All", "News", "Event"].map((t) => (
            <button key={t} className={`btn ${filter === t ? "btn-primary" : ""}`} onClick={() => setFilter(t)}>{t === "Event" ? "Events" : t}</button>
          ))}
        </div>
        {list.length ? <div className="news-grid">{list.map((n) => <NewsCard key={n.id} n={n} />)}</div> : <p style={{ textAlign: "center" }}>Nothing found.</p>}
      </div>
    </section>
  );
}
