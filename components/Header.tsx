'use client';
import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Info, Briefcase, GraduationCap, FolderKanban, Phone, LogIn, Newspaper, Megaphone } from "lucide-react";

const DASHBOARD_URL = process.env.NEXT_PUBLIC_DASHBOARD_URL ?? "https://dashboard.zuvexhub.com/login";

// Edit your menu here. An item with children only opens its dropdown; it is not a link itself.
const navLinks = [
  { label: "Home", icon: Home, href: "/" },
  { label: "About Us", icon: Info, href: "/about" },
  { label: "Services", icon: Briefcase, href: "/services", children: [{ label: "All Services", href: "/services" }] },
  {
    label: "Research Community", icon: GraduationCap, href: "/research-community",
    children: [{ label: "Our Community", href: "/research-community" }, { label: "Publications", href: "/publications" }, { label: "Join Community", href: "/join" }],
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
  const [openItem, setOpenItem] = useState("");
  const pathname = usePathname();
  const topRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const tickerRef = useRef<HTMLDivElement>(null);
  const showTicker = pathname === "/" && news.length > 0;

  // Close the menus when the page changes
  useEffect(() => { setMenuOpen(false); setOpenItem(""); }, [pathname]);

  // Follows the scroll position pixel by pixel: the header slides over the top bar,
  // then the news bar slides up behind the header. The covered parts are clipped,
  // so nothing shows through the see-through header.
  useEffect(() => {
    const update = () => {
      const top = topRef.current, header = headerRef.current, ticker = tickerRef.current;
      if (!top || !header) return;
      const y = Math.max(window.scrollY, 0);
      const topHeight = top.offsetHeight;
      top.style.clipPath = `inset(0 0 ${Math.min(y, topHeight)}px 0)`;
      header.classList.toggle("scrolled", y > 0);
      if (ticker) {
        ticker.style.top = `${header.offsetHeight - ticker.offsetHeight}px`;
        ticker.style.clipPath = `inset(${Math.min(Math.max(y - topHeight, 0), ticker.offsetHeight)}px 0 0 0)`;
      }
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [showTicker]);

  return (
    <>
      <div className="topbar" ref={topRef}>
        <div className="container">
          <span className="topbar-name">ZUVEX HUB: One Hub, Many Solutions</span>
          <nav aria-label="Quick links">
            <Link href="/news">News &amp; Events</Link>
            <Link href="/publications">Publications</Link>
            <a href={DASHBOARD_URL} target="_blank" rel="noopener noreferrer"><LogIn size={14} /> Dashboard sign in</a>
          </nav>
        </div>
      </div>

      <header className="site-header" ref={headerRef}>
      <div className="container nav-wrap">
        <div className="logo">
          <Link href="/"><img src="/assets/logo.png" alt="Zuvex Hub" className="logo-img" /></Link>
        </div>

        <ul className={`nav-links${menuOpen ? " open" : ""}`}>
          {navLinks.map((l) => {
            const current = [l.href, ...(l.children?.map((c) => c.href) ?? [])].some((h) => isActive(pathname, h));
            const open = openItem === l.label;
            return (
              <li key={l.label} className={`${current ? "current" : ""}${open ? " open" : ""}`}
                onMouseEnter={() => l.children && window.matchMedia("(hover: hover)").matches && setOpenItem(l.label)}
                onMouseLeave={() => window.matchMedia("(hover: hover)").matches && setOpenItem("")}>
                {l.children ? (
                  <>
                    <button type="button" className="nav-parent" aria-expanded={open}
                      onClick={(e) => setOpenItem(open && !e.currentTarget.matches(":hover") ? "" : l.label)}>
                      <l.icon size={16} />{l.label}<Caret />
                    </button>
                    <div className="nav-dropdown">
                      <span className="nav-dropdown-title">{l.label}</span>
                      {l.children.map((c) => <Link key={c.label} href={c.href} onClick={() => { setOpenItem(""); setMenuOpen(false); }}>{c.label}</Link>)}
                    </div>
                  </>
                ) : (
                  <Link href={l.href}><l.icon size={16} />{l.label}</Link>
                )}
              </li>
            );
          })}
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

      </header>

      {showTicker && (
        <div className="ticker" ref={tickerRef}>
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
    </>
  );
}