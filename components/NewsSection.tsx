import type { NewsItem } from "../lib/content";
import NewsCard from "./NewsCard";

// The three newest stories
export default function NewsSection({ news }: { news: NewsItem[] }) {
  if (!news.length) return null;

  return (
    <section className="section" id="news">
      <div className="container">
        <div className="news-head">
          <h2>Latest news</h2>
          <p>Announcements and updates from Zuvex Hub.</p>
        </div>
        <div className="news-grid">
          {news.slice(0, 3).map((n) => <NewsCard key={n.id} n={n} />)}
        </div>
      </div>
    </section>
  );
}
