import SectionHeading from "./SectionHeading";
import type { NewsItem } from "../lib/content";
import NewsCard from "./NewsCard";

// The three newest stories
export default function NewsSection({ news }: { news: NewsItem[] }) {
  if (!news.length) return null;

  return (
    <section className="section" id="news">
      <div className="container">
        <SectionHeading eyebrow="STAY UPDATED" title="Latest News" sub="Announcements and updates from Zuvex Hub." />
        <div className="news-grid">
          {news.slice(0, 3).map((n) => <NewsCard key={n.id} n={n} />)}
        </div>
      </div>
    </section>
  );
}
