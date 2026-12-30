import AboutContent from "../../components/AboutContent";
import { getTeam } from "../../lib/content";

export const metadata = { title: "About Us | Zuvex Hub" };

export default async function Page() {
  const team = await getTeam();
  return <AboutContent team={team ?? []} />;
}
