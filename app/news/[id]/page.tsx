import PageBanner from "../../../components/PageBanner";
import { bannerImages } from "../../../components/bannerImages";
import SectionHeading from "../../../components/SectionHeading";
/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { notFound } from "next/navigation";
import NewsCard from "../../../components/NewsCard";
import { getNews, getNewsItem, newsDate } from "../../../lib/content";

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props) {
  const item = await getNewsItem((await params).id);
  return item ? { title: `${item.title} | Zuvex Hub`, description: item.summary } : {};
}

export default async function NewsDetailPage({ params }: Props) {
  const { id } = await params;
  const [item, all] = await Promise.all([getNewsItem(id), getNews()]);
  if (!item) notFound();
  const others = (all ?? []).filter((n) => n.id !== item.id).slice(0, 3);

  return (
    <main>
      <PageBanner title={item.title} subtitle={newsDate(item.published_on)} image={item.image_url ?? bannerImages.news} />
      <div className="container news-page">
      <article>
        <Link href="/news" className="news-more">Back to news</Link>
        {item.image_url && <img src={item.image_url} alt={item.title} />}
        <p className="news-intro">{item.summary}</p>
        {item.body && <div className="news-body">{item.body}</div>}
        {item.link_url && (
          <a href={item.link_url} target="_blank" rel="noreferrer" className="btn btn-primary">Visit link</a>
        )}
      </article>
      {others.length > 0 && (
        <aside>
          <SectionHeading eyebrow="KEEP READING" title="More News" />
          <div className="news-grid">
            {others.map((n) => <NewsCard key={n.id} n={n} />)}
          </div>
        </aside>
      )}
      </div>
    </main>
  );
}
