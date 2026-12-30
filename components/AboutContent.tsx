'use client';
import { useContent } from "./SiteContent";
import PageBanner from "./PageBanner";
import { bannerImages } from "./bannerImages";
import { FolderCheck } from "lucide-react";
import TeamSection from "./TeamSection";
import type { TeamItem } from "./Homepage";
import StatsBar from "./StatsBar";
import { useStats } from "./StatsProvider";
import React, { useEffect } from 'react';

/* ---------- Data ---------- */
const stats = [
    { key: 'happy_clients' as const, label: 'Happy Clients', img: 'Client.png', alt: 'Happy Clients Icon' },
    { key: 'projects' as const, label: 'Projects Delivered', img: 'Projects Delivered.png', alt: 'Projects Delivered Icon' },
    { key: 'years' as const, label: 'Years of Experience', img: 'Years of Experience.png', alt: 'Years of Experience Icon' },
    { key: 'client_satisfaction' as const, label: 'Client Satisfaction', img: 'Client-Centric Approach.png', alt: 'Client Satisfaction Icon' },
];


const partners = [
    'Karachi Research Council',
    'LUMS Innovation Lab',
    'IBA Data Center',
    'Dow Health Institute',
    'NED Engineering Hub',
    'Aga Khan Research',
];


const initials = (name: string) =>
    name.split(' ').map((w) => w[0]).slice(0, 2).join('').toUpperCase();

const CheckIcon = () => (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
        <path d="M20 6L9 17l-5-5" />
    </svg>
);


const MarqueeTrack = ({ reverse = false }: { reverse?: boolean }) => (
    <div className="logo-marquee-row">
        <div className={`logo-marquee-track${reverse ? ' reverse' : ''}`}>
            {[...partners, ...partners].map((name, i) => (
                <div className="logo-chip" key={`${name}-${i}`}>
                    <span className="lc-dot">{initials(name)}</span>
                    <span>{name}</span>
                </div>
            ))}
        </div>
    </div>
);

export default function AboutContent({ team }: { team: TeamItem[] }) {
    const aboutImage = useContent("image.about")?.image_url;
    const nums = useStats();
    // Scroll reveal and count-up stats animations
    useEffect(() => {
        const revealEls = document.querySelectorAll('.reveal, .reveal-scale, .reveal-left, .reveal-right');
        const revealObserver = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('in-view');
                        revealObserver.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
        );
        revealEls.forEach((el) => revealObserver.observe(el));

        const counters = document.querySelectorAll('.num[data-count]');
        const countObserver = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        const el = entry.target as HTMLElement;
                        const target = parseInt(el.dataset.count || '0', 10);
                        const suffix = el.dataset.suffix || '';
                        const duration = 1200;
                        const start = performance.now();

                        const tick = (now: number) => {
                            const progress = Math.min((now - start) / duration, 1);
                            const eased = 1 - Math.pow(1 - progress, 3);
                            el.textContent = Math.round(eased * target) + suffix;
                            if (progress < 1) requestAnimationFrame(tick);
                        };
                        requestAnimationFrame(tick);
                        countObserver.unobserve(el);
                    }
                });
            },
            { threshold: 0.4 }
        );
        counters.forEach((el) => countObserver.observe(el));

        return () => {
            revealObserver.disconnect();
            countObserver.disconnect();
        };
    }, []);

    return (
        <>
            {/* ===== ABOUT PAGE BANNER ===== */}
            <PageBanner page="about" title="About Us" subtitle="Who we are and what drives Zuvex Hub." image={bannerImages.about} />

            {/* ===== STATS STRIP ===== */}
            <StatsBar />

            {/* ===== ABOUT US ===== */}
            <section className="section" id="about">
                <div className="container about-grid">
                    <div className="about-media reveal-left">
                        <div className="frame">
                            <img
                                src={aboutImage || "https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=900&auto=format&fit=crop"}
                                alt="Researchers collaborating"
                            />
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
                        <h2 className="section-heading" style={{ textAlign: 'left', display: 'block' }}>
                            Your Trusted Partner for Innovation &amp; Digital Growth
                        </h2>
                        <p style={{ color: 'var(--text-gray)', fontSize: '15px', marginTop: '16px' }}>
                            ZUVEX HUB unites research, creativity, and technology under one roof. From academic
                            consultancy and branding to software development, IT solutions, and a collaborative
                            Research Community, we empower ideas, accelerate innovation, and build lasting success.
                        </p>
                        <ul className="about-list">
                            {[
                                'Expert Consultancy & Professional Support',
                                'Creative & Technology Solutions',
                                'Research Community & Continuous Learning',
                            ].map((item) => (
                                <li key={item}>
                                    <span className="check"><CheckIcon /></span>
                                    {item}
                                </li>
                            ))}
                        </ul>
                        <a href="/services" className="btn btn-primary">Discover Our Services</a>
                    </div>
                </div>
            </section>

            <TeamSection team={team} />

            {/* ===== FINAL CTA ===== */}
            <section className="cta-final">
                <h2 className="reveal">Be Part of a Growing Research Community</h2>
                <p className="reveal" style={{ '--reveal-delay': '.1s' } as React.CSSProperties}>
                    Connect with researchers, students, academics, and professionals to learn, collaborate,
                    publish, attend workshops, and create meaningful impact together.
                </p>
                <div className="cta-buttons">
                    <a href="/join" className="btn btn-primary reveal" style={{ '--reveal-delay': '.18s' } as React.CSSProperties}>
                        Join Our Community
                    </a>
                    <a href="/services" className="btn btn-outline reveal" style={{ '--reveal-delay': '.26s' } as React.CSSProperties}>
                        Explore the Community
                    </a>
                </div>
            </section>

            {/* ===== PARTNERS ===== */}
            <section className="section partners-section" id="partners">
                <div className="container">
                    <div className="section-heading-wrap reveal">
                        <div className="eyebrow" style={{ justifyContent: 'center' }}>OUR NETWORK</div>
                        <h2 className="section-heading">Our Community &amp; Collaborations</h2>
                        <p className="section-sub">
                            Building meaningful connections with universities, researchers, businesses, and
                            organizations to promote innovation, knowledge sharing, and digital transformation.
                        </p>
                    </div>
                    <div className="reveal-scale">
                        <MarqueeTrack />
                        <MarqueeTrack reverse />
                    </div>
                </div>
            </section>
        </>
    );
}