import HomePage from "../components/Homepage";
import { getServices, getTeam, getNews } from "@/lib/content";

export default async function Page() {
  const [services, team, news] = await Promise.all([getServices(), getTeam(), getNews()]);
  return <HomePage services={services} team={team} news={news ?? []} />;
}