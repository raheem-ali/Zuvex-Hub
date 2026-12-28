import NewsList from "../../components/NewsList";
import StatsBand from "../../components/StatsBand";
import { getNews } from "../../lib/content";

export default async function Page({ searchParams }: { searchParams: Promise<{ type?: string }> }) {
  const { type } = await searchParams;
  const news = await getNews();
  return (
    <>
      <section className="simple-hero"><h1>News and Events</h1></section>
      <StatsBand />
      <NewsList key={type ?? "all"} news={news ?? []} type={type === "news" ? "News" : type === "event" ? "Event" : "All"} />
    </>
  );
}
