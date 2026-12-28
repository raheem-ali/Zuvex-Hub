'use client';
import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Info, Briefcase, GraduationCap, FolderKanban, Phone, LogIn, Newspaper, Megaphone } from "lucide-react";

const DASHBOARD_URL = process.env.NEXT_PUBLIC_DASHBOARD_URL ?? "https://dashboard.zuvexhub.com/login";

// Edit your menu here. Change hrefs to your real routes.
const navLinks = [
  { label: "Home", icon: Home, href: "/" },
  { label: "About Us", icon: Info, href: "/about" },
  { label: "Services", icon: Briefcase, href: "/services", children: [{ label: "Service Details", href: "/services" }] },
  {
    label: "Research Community", icon: GraduationCap, href: "/research-community",
    children: [{ label: "Publications", href: "/publications" }],
  },
  { label: "Portfolio", icon: FolderKanban, href: "/portfolio" },
  { label: "News & Events", icon: Newspaper, href: "/news" },
];

// A menu item stays blue on its own page, its sub-pages and its dropdown pages
const isActive = (pathname: string, href: string) =>
  href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

const Caret = () => (
  <svg className="caret" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
    <path d="M6 9l6 6 6-6" />
  </svg>
);

export default function Header({ news = [] }: { news?: { id: number; title: string }[] }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  // Close the mobile menu when the page changes
  useEffect(() => setMenuOpen(false), [pathname]);

  const mobileMenuStyle: React.CSSProperties | undefined = menuOpen
    ? {
        display: "flex", flexDirection: "column", position: "absolute", top: "100%", left: 0, right: 0,
        background: "#fff", padding: "20px 24px", gap: 16, boxShadow: "0 10px 20px rgba(0,0,0,.08)",
      }
    : undefined;

  return (
    <header className="site-header">
      <div className="topbar">
        <div className="container">
          <span className="topbar-name">ZUVEX HUB: One Hub, Many Solutions</span>
          <nav aria-label="Quick links">
            <Link href="/news">News &amp; Events</Link>
            <Link href="/publications">Publications</Link>
            <a href={DASHBOARD_URL} target="_blank" rel="noopener noreferrer"><LogIn size={14} /> Dashboard sign in</a>
          </nav>
        </div>
      </div>
      <div className="container nav-wrap">
        <div className="logo">
          <Link href="/"><img src="/assets/logo.png" alt="Zuvex Hub" className="logo-img" /></Link>
        </div>

        <ul className="nav-links" style={mobileMenuStyle}>
          {navLinks.map((l) => (
            <li key={l.label} className={[l.href, ...(l.children?.map((c) => c.href) ?? [])].some((h) => isActive(pathname, h)) ? "current" : undefined}>
              <Link href={l.href}><l.icon size={16} />{l.label}{l.children && <Caret />}</Link>
              {l.children && (
                <div className="nav-dropdown">
                  {l.children.map((c) => <Link key={c.label} href={c.href}>{c.label}</Link>)}
                </div>
              )}
            </li>
          ))}
        </ul>

        <div className="nav-cta">
          <Link href="/contact" className={`btn btn-primary${pathname === "/contact" ? " is-active" : ""}`} style={{ padding: "10px 20px" }}>
            <Phone size={15} /> Contact
          </Link>
          <button className="burger" aria-label="Menu" onClick={() => setMenuOpen(!menuOpen)}>
            <span /><span /><span />
          </button>
        </div>
      </div>

      {news.length > 0 && (
        <div className="ticker">
          <span className="ticker-label"><Megaphone size={14} /> Latest News</span>
          <div className="ticker-window">
            <div className="ticker-track">
              {[0, 1].map((copy) => (
                <div key={copy} className="ticker-group" aria-hidden={copy === 1}>
                  {news.map((n) => <Link key={n.id} href={`/news/${n.id}`} tabIndex={copy ? -1 : 0}>✦ {n.title}</Link>)}
                </div>
              ))}
            </div>
          </div>
          <Link href="/news" className="ticker-all">View all →</Link>
        </div>
      )}
    </header>
  );
}