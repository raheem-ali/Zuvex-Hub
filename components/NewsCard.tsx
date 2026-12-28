/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { newsDate, type NewsItem } from "../lib/content";

export default function NewsCard({ n }: { n: NewsItem }) {
  return (
    <Link href={`/news/${n.id}`} className="news-card">
      <div className="news-card-img">
        {n.image_url ? <img src={n.image_url} alt="" /> : <span>Zuvex Hub</span>}
      </div>
      <div className="news-card-body">
        <time dateTime={n.published_on}>{n.category ?? "News"} · {newsDate(n.published_on)}</time>
        <h3>{n.title}</h3>
        <p>{n.summary}</p>
        <span className="news-more">Read full story</span>
      </div>
    </Link>
  );
}
