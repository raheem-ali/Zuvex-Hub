import PageBanner from "../../components/PageBanner";
import { bannerImages } from "../../components/bannerImages";
import ReviewForm from "../../components/forms/ReviewForm";

export const metadata = { title: "Share Your Review | Zuvex Hub" };

export default function Page() {
  return (
    <main>
      <PageBanner page="reviews" title="Share Your Review" subtitle="Tell others about your experience with Zuvex Hub." image={bannerImages.contact} />
      <section className="section">
        <div className="container"><ReviewForm /></div>
      </section>
    </main>
  );
}
