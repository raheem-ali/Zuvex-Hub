import PageBanner from "../../components/PageBanner";
import { bannerImages } from "../../components/bannerImages";
import JoinCommunity from "../../components/JoinCommunity";

export const metadata = { title: "Join Our Research Community | Zuvex Hub" };

export default function JoinPage() {
  return (
    <main className="join-page">
      <PageBanner page="join"
        title="Join Our Research Community"
        subtitle="Connect with researchers, collaborate on innovative ideas, and contribute to a growing community dedicated to research and academic excellence."
        image={bannerImages.join}
        crumbs={[{ label: "Home", href: "/" }, { label: "Research Community", href: "/research-community" }, { label: "Join Community" }]}
      />
      <JoinCommunity />
    </main>
  );
}
