import ResearchCommunityPage from "../../components/ResearchCommunityPage";
import { getMembers, getPublications } from "../../lib/content";

export default async function Page() {
  const [members, papers] = await Promise.all([getMembers(), getPublications()]);
  return <ResearchCommunityPage members={members ?? []} papers={papers ?? []} />;
}
