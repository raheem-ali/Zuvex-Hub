"use client";
import { Fragment } from "react";
import Link from "next/link";
import { Home } from "lucide-react";
import { useContent } from "./SiteContent";
import { bannerImages } from "./bannerImages";

export { bannerImages };

type Props = {
  page?: string; // key of this banner in the dashboard Settings
  title: string;
  subtitle?: string;
  image: string;
  crumbs?: { label: string; href?: string }[];
  children?: React.ReactNode;
};

export default function PageBanner({ page, crumbs, ...fallback }: Props) {
  const saved = useContent(`banner.${page}`);
  const title = saved?.title || fallback.title;
  const subtitle = saved?.subtitle || fallback.subtitle;
  const image = saved?.image_url || fallback.image;
  return (
    <section className="banner" style={{ backgroundImage: `url("${image}")` }}>
      <div className="container">
        {crumbs && (
          <nav className="banner-crumb" aria-label="Breadcrumb">
            <Home size={15} />
            {crumbs.map((c, i) => (
              <Fragment key={c.label}>
                {i > 0 && <span>/</span>}
                {c.href ? <Link href={c.href}>{c.label}</Link> : <em>{c.label}</em>}
              </Fragment>
            ))}
          </nav>
        )}
        <h1>{title}</h1>
        {subtitle && <p>{subtitle}</p>}
      </div>
    </section>
  );
}
