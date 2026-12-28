import StatsBar from "../../components/StatsBar";
import NewsList from "../../components/NewsList";
import { getNews } from "../../lib/content";

export const metadata = { title: "News & Events | Zuvex Hub" };

export default async function NewsPage() {
  const news = await getNews();
  return (
    <main>
      <div className="page-banner">
        <h1>News and Events</h1>
        <p>Announcements, events and workshops from Zuvex Hub.</p>
      </div>
      <StatsBar />
      <NewsList news={news ?? []} />
    </main>
  );
}
