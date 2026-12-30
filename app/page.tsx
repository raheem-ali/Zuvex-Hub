import HomePage from "../components/Homepage";
import { getServices, getTeam, getNews, getSlides, getReviews } from "@/lib/content";

export default async function Page() {
  const [services, team, news, slides, reviews] = await Promise.all([getServices(), getTeam(), getNews(), getSlides(), getReviews()]);
  return <HomePage services={services} team={team} news={news ?? []} slides={slides} reviews={reviews ?? []} />;
}