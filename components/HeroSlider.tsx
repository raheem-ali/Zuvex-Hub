/* eslint-disable @next/next/no-img-element */
"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, MapPin, BadgeCheck } from "lucide-react";
import type { Slide } from "../lib/content";

const DURATION = 6000;
const photo = (id: string) => `https://images.unsplash.com/${id}?q=80&w=1600&auto=format&fit=crop`;
const blank = { id: 0, card_image_url: null, card_badge: null, card_title: null, card_location: null, card_price: null, card_note: null };

// Shown only if the API can't be reached; normally the slides come from the dashboard
const starter: Slide[] = [
  { ...blank, id: 1, title: "One Hub, Many Solutions", subtitle: "Empowering businesses, researchers and innovators with integrated solutions in technology, research, design and digital transformation.", image_url: "/assets/hero-team.jpg", btn_label: "Join Our Community", btn_url: "/join", btn2_label: "Explore Services", btn2_url: "/services", card_image_url: photo("photo-1455390582262-044cdead277a"), card_badge: "Featured", card_title: "Academic & Research Consultancy", card_location: "Karachi, Pakistan", card_price: "Free Consultation", card_note: "We respond within 24 hours" },
  { ...blank, id: 2, title: "Research Support That Moves Your Work Forward", subtitle: "Proposals, thesis writing, data analysis and publication support from experienced researchers.", image_url: photo("photo-1543269865-cbf427effbad"), btn_label: "View Services", btn_url: "/services", btn2_label: "Contact Us", btn2_url: "/contact", card_image_url: photo("photo-1517245386807-bb43f82c33c4"), card_badge: "Popular", card_title: "Software & Web Development", card_location: "Karachi, Pakistan", card_price: "Starting from $49", card_note: "Websites, web apps and business software" },
  { ...blank, id: 3, title: "Join a Growing Research Community", subtitle: "Connect with researchers, scholars and professionals to learn, collaborate and publish.", image_url: photo("photo-1531482615713-2afd69097998"), btn_label: "Join Our Community", btn_url: "/join", btn2_label: "View Publications", btn2_url: "/publications", card_image_url: photo("photo-1523050854058-8df90110c9f1"), card_badge: "Open Now", card_title: "Research Community", card_location: "Online and in Karachi", card_price: "Become a Member", card_note: "Network, collaborate and publish" },
];

export default function HeroSlider({ slides }: { slides: Slide[] | null }) {
  const list = slides?.length ? slides : starter;
  const [index, setIndex] = useState(0);
  const current = index % list.length;
  const go = (step: number) => setIndex((current + step + list.length) % list.length);

  useEffect(() => {
    if (list.length < 2) return;
    const id = setTimeout(() => setIndex((current + 1) % list.length), DURATION);
    return () => clearTimeout(id);
  }, [current, list.length]);

  return (
    <section className="slider" id="home" aria-roledescription="carousel">
      {list.map((s, i) => {
        const Title = i === 0 ? "h1" : "h2";
        return (
          <div key={s.id} className={`slide${i === current ? " active" : ""}`} aria-hidden={i !== current} inert={i !== current}>
            <div className="slide-bg" style={s.image_url ? { backgroundImage: `url("${s.image_url}")` } : undefined} />
            <div className="container slide-grid">
              <div className="slide-text">
                <Title>{s.title}</Title>
                {s.subtitle && <p>{s.subtitle}</p>}
                <div className="slide-buttons">
                  {s.btn_label && s.btn_url && <Link href={s.btn_url} className="slide-btn solid">{s.btn_label}</Link>}
                  {s.btn2_label && s.btn2_url && <Link href={s.btn2_url} className="slide-btn">{s.btn2_label}</Link>}
                </div>
              </div>
              {s.card_title && (
                <div className="slide-card">
                  {s.card_image_url && (
                    <div className="slide-card-img">
                      <img src={s.card_image_url} alt="" />
                      {s.card_badge && <span><BadgeCheck size={16} /> {s.card_badge}</span>}
                    </div>
                  )}
                  <h3>{s.card_title}</h3>
                  {s.card_location && <small><MapPin size={15} /> {s.card_location}</small>}
                  {s.card_price && <strong>{s.card_price}</strong>}
                  {s.card_note && <small>{s.card_note}</small>}
                </div>
              )}
            </div>
          </div>
        );
      })}
      {list.length > 1 && (
        <div className="slider-controls">
          <div className="container">
            <button type="button" className="arrow" aria-label="Previous slide" onClick={() => go(-1)}><ChevronLeft size={20} /></button>
            <button type="button" className="arrow" aria-label="Next slide" onClick={() => go(1)}><ChevronRight size={20} /></button>
            {list.map((s, i) => (
              <button type="button" key={s.id} className={`dot${i === current ? " active" : ""}`} aria-label={`Slide ${i + 1}`} onClick={() => setIndex(i)} />
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
