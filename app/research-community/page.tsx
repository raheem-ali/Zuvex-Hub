import ResearchCommunityPage from "../../components/ResearchCommunityPage";
import { getMembers } from "../../lib/content";

export default async function Page() {
  const members = await getMembers();
  return <ResearchCommunityPage members={members ?? []} />;
}
