import PageBanner from "../../components/PageBanner";
import { bannerImages } from "../../components/bannerImages";
import StatsBar from "../../components/StatsBar";
import NewsList from "../../components/NewsList";
import { getNews } from "../../lib/content";

export const metadata = { title: "News & Events | Zuvex Hub" };

export default async function NewsPage() {
  const news = await getNews();
  return (
    <main>
      <PageBanner page="news" title="News and Events" subtitle="Announcements, events and workshops from Zuvex Hub." image={bannerImages.news} />
      <StatsBar />
      <NewsList news={news ?? []} />
    </main>
  );
}
