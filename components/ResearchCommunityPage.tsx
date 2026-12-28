'use client';
import type { MemberItem } from '../lib/content';
import StatsBar from "./StatsBar";
import Partners from "./Partners";
import type { PublicationItem } from "./Publicationspage";
import React, { useEffect, useRef, useState } from 'react';

/* ---------- Icons ---------- */
const Svg = ({
    size = 16,
    sw = 2,
    stroke = 'currentColor',
    children,
}: {
    size?: number;
    sw?: number;
    stroke?: string;
    children: React.ReactNode;
}) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth={sw}>
        {children}
    </svg>
);

const I = {
    users: (
        <>
            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
            <circle cx="9" cy="7" r="4" />
            <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
            <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </>
    ),
    file: (
        <>
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
            <path d="M14 2v6h6" />
        </>
    ),
    book: (
        <>
            <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
            <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
        </>
    ),
    openBook: (
        <>
            <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
            <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
        </>
    ),
    layers: (
        <>
            <path d="M12 2L2 7l10 5 10-5-10-5z" />
            <path d="M2 17l10 5 10-5M2 12l10 5 10-5" />
        </>
    ),
    bars: <path d="M18 20V10M12 20V4M6 20v-6" />,
    heart: (
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
    ),
    globe: (
        <>
            <circle cx="12" cy="12" r="10" />
            <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
        </>
    ),
    target: (
        <>
            <circle cx="12" cy="12" r="10" />
            <circle cx="12" cy="12" r="6" />
            <circle cx="12" cy="12" r="2" />
        </>
    ),
    building: <path d="M3 21h18M4 21V9l8-6 8 6v12M9 21V13h6v8" />,
    edit: (
        <>
            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
            <path d="M18.5 2.5a2.12 2.12 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
        </>
    ),
    calendar: (
        <>
            <rect x="3" y="4" width="18" height="18" rx="2" />
            <path d="M16 2v4M8 2v4M3 10h18" />
        </>
    ),
    chart: (
        <>
            <path d="M3 3v18h18" />
            <path d="M18.7 8.5l-4.2 4.2-3-3-4.5 4.5" />
        </>
    ),
    trophy: (
        <>
            <path d="M8 21h8M12 17v4" />
            <path d="M7 4h10v5a5 5 0 0 1-10 0V4z" />
            <path d="M17 4h3a2 2 0 0 1 0 4h-1M7 4H4a2 2 0 0 0 0 4h1" />
        </>
    ),
    clock: (
        <>
            <circle cx="12" cy="12" r="10" />
            <path d="M12 6v6l4 2" />
        </>
    ),
    pin: (
        <>
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
            <circle cx="12" cy="10" r="3" />
        </>
    ),
    userCheck: (
        <>
            <circle cx="9" cy="7" r="4" />
            <path d="M3 21v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2" />
            <path d="M17 8l3 3 5-5" transform="translate(-2,-1)" />
        </>
    ),
    arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
    prev: <path d="M15 18l-6-6 6-6" />,
    next: <path d="M9 18l6-6-6-6" />,
};

/* ---------- Data ---------- */

const platformList = [
    { label: 'Expert Mentorship', icon: I.users },
    { label: 'Workshops & Training', icon: I.file },
    { label: 'Publication Support', icon: I.book },
    { label: 'Access to Resources', icon: I.layers },
    { label: 'Academic Networking', icon: I.users },
    { label: 'Career Development', icon: I.bars },
    { label: 'Research Collaboration', icon: I.heart },
    { label: 'Global Opportunities', icon: I.globe },
];



const publications = [
    {
        title: 'The Impact of Fintech Innovation on Financial Inclusion',
        author: 'Ahmed Khan', date: 'May 20, 2024', tag: 'Finance',
        img: 'https://images.unsplash.com/photo-1518186285589-2f7649de83e0?q=80&w=500&auto=format&fit=crop',
        alt: 'Fintech innovation research',
    },
    {
        title: 'Sustainable Development Goals and Environmental Performance',
        author: 'Sara Ali', date: 'May 18, 2024', tag: 'Sustainability',
        img: 'https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?q=80&w=500&auto=format&fit=crop',
        alt: 'Sustainable development research',
    },
    {
        title: 'Artificial Intelligence Adoption in Higher Education',
        author: 'Usman Sheikh', date: 'May 15, 2024', tag: 'Technology',
        img: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=500&auto=format&fit=crop',
        alt: 'AI in higher education research',
    },
];


const explore = [
    { cls: 'c1', icon: I.users, stroke: 'var(--blue)', title: 'About Community', text: 'Learn about our mission, vision and values.', link: 'Learn More', href: '#platform' },
    { cls: 'c2', icon: I.userCheck, stroke: 'var(--teal)', title: 'Join Community', text: 'Become a member and start your research journey.', link: 'Join Now', href: 'index.html#get-in-touch' },
    { cls: 'c3', icon: I.book, stroke: 'var(--blue)', title: 'Publications', text: 'Browse and explore research papers and articles.', link: 'Explore Now', href: 'blog.html' },
    { cls: 'c4', icon: I.calendar, stroke: 'var(--teal)', title: 'News', text: 'Read the latest updates and announcements.', link: 'View News', href: '/#news' },
];

const delay = (i: number, step = 0.04, base = 0.02) =>
    ({ '--reveal-delay': `${(base + i * step).toFixed(2)}s` } as React.CSSProperties);

export default function ResearchCommunityPage({ members, latest }: { members: MemberItem[]; latest: PublicationItem[] }) {
    // The four newest from the dashboard, or the samples while none are published
    const cards = latest.length
        ? latest.slice(0, 4).map((p) => ({ title: p.title, author: p.authors, date: String(p.year), tag: p.type, img: p.cover_url, alt: p.title }))
        : publications;
    const membersRef = useRef<HTMLDivElement>(null);

    // Scroll reveal and count-up stats animations
    useEffect(() => {
        const revealEls = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
        const revealObserver = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('in-view');
                        revealObserver.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
        );
        revealEls.forEach((el) => revealObserver.observe(el));

        return () => {
            revealObserver.disconnect();
        };
    }, []);

    const scrollGrid = (ref: React.RefObject<HTMLDivElement | null>, dir: number) =>
        ref.current?.scrollBy({ left: dir * 260, behavior: 'smooth' });

    return (
        <>
            <div className="page-banner">
                <h1>Research Community</h1>
                <p>A collaborative platform connecting researchers, scholars, students, and professionals to share knowledge and publish research.</p>
            </div>
            <StatsBar />

            {/* ===== PLATFORM / ABOUT COMMUNITY ===== */}
            <section className="section" id="platform" style={{ paddingTop: 0 }}>
                <div className="container platform-grid">
                    <div className="platform-media reveal-left">
                        <img
                            src="https://images.unsplash.com/photo-1543269865-cbf427effbad?q=80&w=900&auto=format&fit=crop"
                            alt="Students studying together in a library"
                        />
                    </div>
                    <div className="platform-text reveal-right">
                        <div className="eyebrow">WHY JOIN OUR COMMUNITY?</div>
                        <h2>A Platform for Collaboration and Academic Growth</h2>
                        <p>
                            Our Research Community is designed to support every stage of the research journey — from
                            learning research methodologies to publishing scholarly work and building collaborations
                            with experts worldwide.
                        </p>
                        <ul className="platform-list">
                            {platformList.map((item) => (
                                <li key={item.label}>
                                    <span className="p-ico"><Svg>{item.icon}</Svg></span>
                                    {item.label}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </section>

            {/* ===== PUBLICATIONS ===== */}
            <section className="section" style={{ background: 'var(--bg-light)' }} id="publications">
                <div className="container">
                    <div className="pe-grid" style={{ gridTemplateColumns: '1fr' }}>
                        <div>
                            <div className="pe-head reveal">
                                <div>
                                    <div className="eyebrow">LATEST PUBLICATIONS</div>
                                    <h3>Explore Recent Research</h3>
                                </div>
                                <a href="/publications" className="view-all">
                                    View All Publications <Svg size={12}>{I.arrow}</Svg>
                                </a>
                            </div>
                            <div className="pub-row pub-row-4">
                                {cards.map((p, i) => (
                                    <div className="pub-card reveal" key={p.title} style={delay(i)}>
                                        <div className="pub-img">{p.img && <img src={p.img} alt={p.alt} />}</div>
                                        <div className="pub-body">
                                            <h5>{p.title}</h5>
                                            <div className="pub-meta">
                                                <span>{p.author}</span><span>·</span><span>{p.date}</span>
                                                <span className="tag">{p.tag}</span>
                                            </div>
                                            <a className="pub-link" href="/publications">
                                                Read More <Svg size={12}>{I.arrow}</Svg>
                                            </a>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                    </div>
                </div>
            </section>

            {/* ===== MEET OUR COMMUNITY ===== */}
            <section className="section">
                <div className="container">
                    <div className="section-heading-wrap reveal">
                        <div className="eyebrow" style={{ justifyContent: 'center' }}>MEET OUR COMMUNITY</div>
                        <h2 className="section-heading">Connect with Researchers Worldwide</h2>
                    </div>
                    <div className="members-head reveal" style={{ marginTop: '-30px' }}>
                        <span></span>
                        <div className="members-nav">
                            <button aria-label="Previous" onClick={() => scrollGrid(membersRef, -1)}>
                                <Svg size={14}>{I.prev}</Svg>
                            </button>
                            <button aria-label="Next" onClick={() => scrollGrid(membersRef, 1)}>
                                <Svg size={14}>{I.next}</Svg>
                            </button>
                        </div>
                    </div>
                    <div className="members-grid" ref={membersRef}>
                        {members.map((m, i) => (
                            <div className="member-card reveal" key={m.id} style={delay(i)}>
                                <div className="member-avatar">{m.photo_url && <img src={m.photo_url} alt={m.name} />}</div>
                                <h5>{m.name}</h5>
                                <span className="member-role">{m.role}</span>
                                <div className="member-field">{m.field}</div>
                                <div className="member-socials">
                                    {([['in', m.linkedin_url], ['G', m.scholar_url], ['RG', m.researchgate_url]] as const).map(
                                        ([text, url]) => url && <a key={text} href={url} target="_blank" rel="noreferrer">{text}</a>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="cta-final">
                <h2>Be Part of a Growing Research Community</h2>
                <p>Connect with researchers, students, academics, and professionals to learn, collaborate and publish.</p>
                <div className="hero-buttons">
                    <a href="/contact" className="btn btn-primary">Join Our Community</a>
                    <a href="/publications" className="btn btn-outline">Explore Publications</a>
                </div>
            </section>
            <Partners />
        </>
    );
}