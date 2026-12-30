import SectionHeading from "../../components/SectionHeading";
import PageBanner from "../../components/PageBanner";
import { bannerImages } from "../../components/bannerImages";
import StatsBar from "../../components/StatsBar";
import { Mail, MessageCircle, Phone } from "lucide-react";

export const metadata = { title: "Contact Us | Zuvex Hub" };

const cards = [
  { title: "WhatsApp", value: "+92 300 0141342", note: "Chat with us directly", action: "Chat on WhatsApp", href: "https://wa.me/923000141342", icon: MessageCircle },
  { title: "Phone Call", value: "+92 300 0141342", note: "Speak with our team", action: "Call Now", href: "tel:+923000141342", icon: Phone },
  { title: "Email", value: "zuvexhub@gmail.com", note: "Send us your inquiries", action: "Send Email", href: "mailto:zuvexhub@gmail.com", icon: Mail },
];

export default function ContactPage() {
  return (
    <main>
      <PageBanner page="contact" title="Contact Us" subtitle="Let’s connect and bring your ideas to life." image={bannerImages.contact} />
      <StatsBar />
      <section className="section">
        <div className="container">
          <SectionHeading eyebrow="REACH US" title="Get in Touch" sub="Choose the most convenient way to reach us." />
          <div className="contact-grid">
            {cards.map((c) => (
              <div key={c.title} className={`contact-card${c.title === "WhatsApp" ? " whatsapp" : ""}`}>
                <span className="contact-icon"><c.icon size={30} /></span>
                <h3>{c.title}</h3>
                <strong>{c.value}</strong>
                <p>{c.note}</p>
                <a className="btn btn-primary" href={c.href} {...(c.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                  <c.icon size={16} /> {c.action}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
