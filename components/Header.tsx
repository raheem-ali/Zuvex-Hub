'use client';
import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Info, Briefcase, GraduationCap, FolderKanban, Phone, LogIn, Newspaper } from "lucide-react";

const DASHBOARD_URL = process.env.NEXT_PUBLIC_DASHBOARD_URL ?? "https://dashboard.zuvexhub.com/login";

// Edit your menu here. Change hrefs to your real routes.
const navLinks = [
  { label: "Home", icon: Home, href: "/" },
  { label: "About Us", icon: Info, href: "/about" },
  { label: "Services", icon: Briefcase, href: "/services", children: [{ label: "Service Details", href: "/services" }] },
  {
    label: "Research Community", icon: GraduationCap, href: "/research-community",
    children: [
      { label: "Publications", href: "/publications" }
    ],
  },
  {
    label: "Portfolio", icon: FolderKanban, href: "/portfolio",
    children: [
      { label: "All Projects", href: "/portfolio" },
      { label: "Project Details", href: "/portfolio-details" },
    ],
  },
  { label: "News & Events", icon: Newspaper, href: "/news", children: [{ label: "News", href: "/news?type=news" }, { label: "Events", href: "/news?type=event" }] },
];

const Caret = () => (
  <svg className="caret" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
    <path d="M6 9l6 6 6-6" />
  </svg>
);

export default function Header() {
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
            <Link href="/news">News</Link>
            <Link href="/publications">Publications</Link>
            <a href={DASHBOARD_URL} target="_blank" rel="noopener noreferrer"><LogIn size={14} /> Dashboard sign in</a>
          </nav>
        </div>
      </div>
      <div className="container nav-wrap">
        <div className="logo">
          <Link href="/"><img src="/logo.png" alt="Zuvex Hub" style={{ height: 40, width: "auto" }} /></Link>
        </div>

        <ul className="nav-links" style={mobileMenuStyle}>
          {navLinks.map((l) => (
            <li key={l.label} className={(l.href === "/" ? pathname === "/" : pathname.startsWith(l.href) || l.children?.some((c) => pathname === c.href)) ? "current" : undefined}>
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
          <Link href="/contact" className="btn btn-primary" style={{ padding: "10px 20px" }}>
            <Phone size={15} /> Contact
          </Link>
          <button className="burger" aria-label="Menu" onClick={() => setMenuOpen(!menuOpen)}>
            <span /><span /><span />
          </button>
        </div>
      </div>
    </header>
  );
}