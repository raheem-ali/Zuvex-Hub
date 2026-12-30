'use client';
import HeroSlider from "./HeroSlider";
import Testimonials from "./Testimonials";
import { useContent } from "./SiteContent";
import type { Slide, Review } from "../lib/content";
import WhyChooseUs from "./WhyChooseUs";
/* eslint-disable @next/next/no-img-element */
import TeamSection from "./TeamSection";
import { FolderCheck } from "lucide-react";
import StatsBar from "./StatsBar";
import type { NewsItem } from "../lib/content";
import Partners from "./Partners";
import NewsSection from "./NewsSection";
import { useStats } from "./StatsProvider";
import React from "react";

/* ---------- Types for dynamic content (served by Laravel) ---------- */
export type ServiceItem = {
  id: number;
  title: string;
  description: string;
  icon_url: string | null;
};

export type TeamItem = {
  id: number;
  name: string;
  role: string;
  bio: string;
  photo_url: string | null;
  linkedin_url: string | null;
};

/* ---------- Small helpers ---------- */
const delay = (i: number, step = 0.06) =>
  ({ ["--reveal-delay" as any]: `${(0.04 + i * step).toFixed(2)}s` } as React.CSSProperties);

const Check = ({ size = 16, w = 3 }: { size?: number; w?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={w}>
    <path d="M20 6L9 17l-5-5" />
  </svg>
);

const Arrow = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

const Heading = ({
  eyebrow, title, sub, light = false,
}: { eyebrow: string; title: string; sub?: string; light?: boolean }) => (
  <div className="section-heading-wrap reveal">
    <div className="eyebrow" style={{ justifyContent: "center", color: light ? "#9db4ff" : undefined }}>
      {eyebrow}
    </div>
    <h2 className="section-heading">{title}</h2>
    {sub && <p className="section-sub">{sub}</p>}
  </div>
);

/* ---------- Data ---------- */
const ICON = "/assets/images";


const aboutPoints = [
  "Expert Consultancy & Professional Support",
  "Creative & Technology Solutions",
  "Research Community & Continuous Learning",
];


/* Fallback content: only used if the Laravel API can't be reached */
const defaultServices = [
  { icon: "Academic & Research Consultancy.png", title: "Academic & Research Consultancy", text: "Professional support for research proposals, thesis writing, data analysis, publications, and academic success." },
  { icon: "Graphic Design & Branding.png", title: "Graphic Design & Branding", text: "Build a strong brand identity with creative logos, marketing materials, social media designs, and visual branding." },
  { icon: "Software & Web Development.png", title: "Software & Web Development", text: "Custom software, responsive websites, web applications, and business solutions built for performance and growth." },
  { icon: "IT Consultancy & Digital Solutions.png", title: "IT Consultancy & Digital Solutions", text: "Expert technology consulting, digital transformation, system optimization, and strategic IT support." },
  { icon: "Research Community.png", title: "Research Community", text: "Join a collaborative network of students, researchers, and professionals for learning, publications, seminars, and networking." },
  { icon: "Training & Professional Development.png", title: "Training & Professional Development", text: "Enhance your skills through practical workshops, mentorship, webinars, and industry-focused training programs." },
];

const process = [
  { title: "Consultation", text: "We begin by understanding your goals, challenges, and requirements to recommend the best solution for your needs." },
  { title: "Strategy & Planning", text: "Our team develops a customized plan with the right approach, timeline, and resources to ensure project success." },
  { title: "Design & Development", text: "We transform ideas into reality through expert research, creative design, innovative technology, and continuous collaboration." },
  { title: "Delivery & Support", text: "We deliver high-quality solutions on time and provide ongoing support to help you achieve long-term success." },
];

const stats = [
  { icon: "Client.png", key: 'happy_clients' as const, label: "Happy Clients" },
  { icon: "Projects Delivered.png", key: 'projects' as const, label: "Projects Delivered" },
  { icon: "Years of Experience.png", key: 'years' as const, label: "Years of Experience" },
  { icon: "Client-Centric Approach.png", key: 'client_satisfaction' as const, label: "Client Satisfaction" },
];

/* Fallback content: only used if the Laravel API can't be reached */

const portfolio = [
  { img: "photo-1555949963-aa79dcee981c", title: "Game Review Sentiment Analysis Using Deep Learning", sub: "Artificial Intelligence & Natural Language Processing", color: "#e6469c" },
  { img: "photo-1526379095098-d400fd0bf935", title: "Sindhi Keyword Extraction Using BERT", sub: "Natural Language Processing & Research", color: "var(--blue)" },
  { img: "photo-1455390582262-044cdead277a", title: "Academic Research Portfolio", sub: "20+ Thesis, Research Projects & Publications", color: "var(--orange)" },
  { img: "photo-1516321318423-f06f85e504b3", title: "Custom Software & Web Solutions", sub: "Business Applications & Digital Innovation", color: "#17a398" },
];

const blogs = [
  { img: "photo-1454165804606-c3d57bc86b40", cat: "Research", title: "5 Habits of a Strong Research Proposal", text: "What reviewers actually look for, and the small changes that make a proposal stand out." },
  { img: "photo-1551288049-bebda4e38f71", cat: "Data", title: "Turning Messy Survey Data Into a Clear Story", text: "A practical walkthrough of cleaning, analyzing and visualizing field survey data." },
  { img: "photo-1517245386807-bb43f82c33c4", cat: "Community", title: "Inside Our Spring Mentorship Cohort", text: "Highlights from this season's cohort, and how to apply for the next one." },
  { img: "photo-1532094349884-543bc11b234d", cat: "Publishing", title: "How to Choose the Right Journal for Your Paper", text: "A quick framework for matching your research to the journals most likely to accept it." },
];


const plans = [
  {
    name: "Professional", featured: true, price: "$99", cta: "Get Started",
    desc: "Ideal for research, branding, websites, and software projects.",
    features: ["Dedicated Project Support", "Customized Solutions", "Progress Updates", "Priority Support", "Quality Assurance"],
  },
  {
    name: "Starter", price: "$49", cta: "Get Started",
    desc: "Perfect for small tasks and consultations.",
    features: ["Free Initial Consultation", "Project Requirement Analysis", "Email Support", "Basic Project Guidance"],
  },
  {
    name: "Enterprise", price: "$199", cta: "Contact Us",
    desc: "Designed for organizations and large-scale projects.",
    features: ["Complete End-to-End Solutions", "Dedicated Project Manager", "Long-Term Technical Support", "Business & IT Consultancy", "Priority Delivery"],
  },
];

const reachPoints = [
  { title: "Fast Response", text: "We respond to every inquiry within 24 hours.", icon: <><circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" /></> },
  { title: "Expert Guidance", text: "Connect directly with experienced professionals who understand your requirements.", icon: <><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></> },
  { title: "Free Consultation", text: "Your first consultation is completely free, confidential, and without obligation.", icon: <><rect x="3" y="11" width="18" height="10" rx="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></> },
];


/* ---------- Page ---------- */
export default function HomePage({
  services,
  team,
  news,
  slides,
  reviews,
}: {
  slides: Slide[] | null;
  reviews: Review[];
  news: NewsItem[];
  services: ServiceItem[] | null;
  team: TeamItem[] | null;
}) {
  const aboutImage = useContent("image.about")?.image_url;
    const nums = useStats();

  // Dynamic content from the dashboard, or the hardcoded fallback if the API is down
  const serviceList: ServiceItem[] =
    services ??
    defaultServices.map((s, i) => ({
      id: i,
      title: s.title,
      description: s.text,
      icon_url: `${ICON}/${s.icon}`,
    }));

  const teamList: TeamItem[] = team ?? [];



  return (
    <main>
      <HeroSlider slides={slides} />

      <StatsBar />

      {/* ===== ABOUT ===== */}
      <section className="section" id="about" style={{ background: "#F7F8FB" }}>
        <div className="container about-grid">
          <div className="about-media reveal-left">
            <div className="frame">
              <img src={aboutImage || "https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=900&auto=format&fit=crop"} alt="Researchers collaborating" />
            </div>
            <div className="about-badge">
              <div className="ico">
                <FolderCheck size={20} />
              </div>
              <div>
                <div className="num">{nums.projects.value}{nums.projects.suffix}</div>
                <div className="lbl">Projects Delivered</div>
              </div>
            </div>
          </div>

          <div className="reveal-right">
            <div className="eyebrow">ABOUT ZUVEX HUB</div>
            <h2 className="section-heading" style={{ textAlign: "left", display: "block" }}>
              Your Trusted Partner for Innovation & Digital Growth
            </h2>
            <p style={{ color: "var(--text-gray)", fontSize: 15, marginTop: 16 }}>
              ZUVEX HUB unites research, creativity, and technology under one roof. From academic consultancy and branding to software development, IT solutions, and a collaborative Research Community, we empower ideas, accelerate innovation, and build lasting success.
            </p>
            <ul className="about-list">
              {aboutPoints.map((p) => (
                <li key={p}><span className="check"><Check size={13} /></span>{p}</li>
              ))}
            </ul>
            <a href="#services" className="btn btn-primary">Discover Our Services</a>
          </div>
        </div>
      </section>

      <WhyChooseUs />

      {/* ===== SERVICES (dynamic) ===== */}
      <section className="section" style={{ background: "var(--bg-light)" }} id="services">
        <div className="container">
          <Heading
            eyebrow="WHAT WE OFFER"
            title="Our Services"
            sub="Comprehensive solutions designed to empower students, businesses, researchers, and organizations through innovation, technology, and expert support."
          />
          <div className="services-grid">
            {serviceList.map((s, i) => (
              <div key={s.id} className="service-card reveal" style={delay(i)}>
                <div className="s-num">{String(i + 1).padStart(2, "0")}</div>
                <div className="s-icon">
                  {s.icon_url && <img src={s.icon_url} alt={`${s.title} icon`} width={54} height={54} />}
                </div>
                <h3>{s.title}</h3>
                <p>{s.description}</p>
                <span className="s-link">Learn More <Arrow /></span>
              </div>
            ))}
          </div>
          <div className="services-cta reveal">
            <a href="#services" className="btn btn-outline-dark">All Services</a>
          </div>
        </div>
      </section>

      {/* ===== PROCESS ===== */}
      <section className="section process-section" id="process">
        <div className="container">
          <Heading
            eyebrow="HOW WE WORK" title="Our Process" light
            sub="A simple, transparent process designed to understand your needs, deliver tailored solutions, and build lasting partnerships."
          />
          <div className="process-grid">
            {process.map((p, i) => (
              <div key={p.title} className="process-card reveal" style={delay(i)}>
                <div className="p-step">{String(i + 1).padStart(2, "0")}</div>
                <h4>{p.title}</h4>
                <p>{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <NewsSection news={news} />

      <TeamSection team={teamList} />

      {/* ===== PORTFOLIO ===== */}
      <section className="section portfolio-section" id="portfolio">
        <div className="portfolio-bg" />
        <div className="container">
          <Heading
            eyebrow="OUR PORTFOLIO" title="Featured Projects" light
            sub="Discover some of our successful projects in artificial intelligence, natural language processing, academic research, and software solutions."
          />
          <div className="portfolio-grid">
            {portfolio.map((p, i) => (
              <div key={p.title} className="portfolio-card reveal" style={delay(i)}>
                <div className="portfolio-img">
                  <img src={`https://images.unsplash.com/${p.img}?q=80&w=600&auto=format&fit=crop`} alt={p.title} />
                </div>
                <div className="portfolio-label">
                  <h4 style={{ color: p.color }}>{p.title}</h4>
                  <span>{p.sub}</span>
                </div>
              </div>
            ))}
          </div>
          <div className="portfolio-cta reveal">
            <a href="#portfolio" className="btn btn-outline-dark">All Projects</a>
          </div>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="cta-final">
        <h2 className="reveal">Be Part of a Growing Research Community</h2>
        <p className="reveal" style={delay(1, 0.1)}>
          Connect with researchers, students, academics, and professionals to learn, collaborate, publish, attend workshops, and create meaningful impact together.
        </p>
        <div className="cta-buttons">
          <a href="/join" className="btn btn-primary reveal" style={delay(2, 0.1)}>Join Our Community</a>
          <a href="#services" className="btn btn-outline reveal" style={delay(3, 0.1)}>Explore the Community</a>
        </div>
      </section>

      <Partners />

      <Testimonials reviews={reviews} />

      {/* ===== PRICING ===== */}
      <section className="section" id="pricing">
        <div className="container">
          <div className="pricing-grid">
            <div className="pricing-intro reveal-left">
              <div className="eyebrow">PRICING PLANS</div>
              <h2>Choose the Right Plan</h2>
              <p>Flexible plans designed to meet the needs of students, professionals, startups, businesses, and organizations.</p>
              <a href="#pricing" className="btn-orange">View All Plans</a>
            </div>

            {plans.map((p, i) => (
              <div key={p.name} className={`price-card reveal ${p.featured ? "featured" : ""}`} style={delay(i)}>
                <h4>{p.name}</h4>
                <p className="p-desc">{p.desc}</p>
                <div className="p-amount">{p.price}<span> Starting From</span></div>
                <ul className="p-features">
                  {p.features.map((f) => (
                    <li key={f}><span className="check"><Check /></span>{f}</li>
                  ))}
                </ul>
                <a href="/contact" className="btn-orange">{p.cta}</a>
              </div>
            ))}
          </div>
        </div>
      </section>

    </main>
  );
}