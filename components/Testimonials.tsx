"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import SectionHeading from "./SectionHeading";
import type { Review } from "../lib/content";

const initials = (name: string) => name.replace("Dr.", "").trim().split(/\s+/).map((w) => w[0]).slice(0, 2).join("").toUpperCase();

export default function Testimonials({ reviews }: { reviews: Review[] }) {
  const [perView, setPerView] = useState(3);
  const [index, setIndex] = useState(0);
  const pages = Math.max(1, Math.ceil(reviews.length / perView));
  const page = index % pages;

  useEffect(() => {
    const fit = () => setPerView(window.innerWidth < 700 ? 1 : window.innerWidth < 1000 ? 2 : 3);
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, []);

  return (
    <section className="section" id="testimonials">
      <div className="container">
        <div className="reviews-panel">
          <SectionHeading light eyebrow="CLIENT TESTIMONIALS" title="Trusted by Clients, Driven by Excellence"
            sub="Discover how our technology and research solutions make a meaningful difference for our clients." />
          {reviews.length > 0 && (
            <div className="reviews-grid">
              {reviews.slice(page * perView, page * perView + perView).map((r) => (
                <article key={r.id} className="review-card">
                  <div className="review-top">
                    <Quote size={22} className="review-quote" />
                    <span role="img" aria-label={`${r.rating} out of 5 stars`}>
                      {[1, 2, 3, 4, 5].map((n) => <Star key={n} size={15} fill={n <= r.rating ? "#f5b335" : "none"} color="#f5b335" />)}
                    </span>
                  </div>
                  {r.service && <small className="review-service">{r.service}</small>}
                  <p>“{r.message}”</p>
                  <div className="review-person">
                    <span>{initials(r.name)}</span>
                    <div><h4>{r.name}</h4><small>{r.role}</small></div>
                  </div>
                </article>
              ))}
            </div>
          )}
          {pages > 1 && (
            <div className="reviews-controls">
              <button type="button" className="arrow" aria-label="Previous reviews" onClick={() => setIndex((page - 1 + pages) % pages)}><ChevronLeft size={18} /></button>
              {Array.from({ length: pages }, (_, i) => (
                <button type="button" key={i} className={`dot${i === page ? " active" : ""}`} aria-label={`Reviews page ${i + 1}`} onClick={() => setIndex(i)} />
              ))}
              <button type="button" className="arrow" aria-label="Next reviews" onClick={() => setIndex((page + 1) % pages)}><ChevronRight size={18} /></button>
            </div>
          )}
          <div className="reviews-write"><Link href="/reviews" className="btn btn-primary">Write a Review</Link></div>
        </div>
      </div>
    </section>
  );
}
