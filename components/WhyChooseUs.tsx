import { Star, Sun, ShieldCheck, Handshake } from "lucide-react";
import SectionHeading from "./SectionHeading";

const items = [
  { icon: Star, title: "Expert-Led Solutions", text: "Expertise across technology, research and creative services." },
  { icon: Sun, title: "Innovation & Technology", text: "Smart, modern solutions tailored to your goals." },
  { icon: ShieldCheck, title: "Trust & Confidentiality", text: "Responsible handling of your ideas, research and data." },
  { icon: Handshake, title: "Client-First Partnership", text: "Personalized support for lasting success." },
];

export default function WhyChooseUs() {
  return (
    <section className="section" id="why">
      <div className="container">
        <SectionHeading eyebrow="THE ZUVEX DIFFERENCE" title="Why Choose Us" sub="Expertise, innovation and reliable support—all under one hub." />
        <div className="choose-grid">
          {items.map(({ icon: Icon, title, text }) => (
            <div key={title} className="choose-card">
              <span><Icon size={22} /></span>
              <h4>{title}</h4>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
