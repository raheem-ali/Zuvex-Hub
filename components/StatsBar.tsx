"use client";
import SectionHeading from "./SectionHeading";
import { Briefcase, FolderCheck, BookOpen, Handshake, Users, Landmark, Award, Globe, Star, Trophy, Calendar, Download } from "lucide-react";
import { useStatRows, useServicesCount, type StatRow } from "./StatsProvider";
import { useContent } from "./SiteContent";

// Keep the names in step with the dashboard's Site numbers page
const icons: Record<string, typeof Users> = {
  briefcase: Briefcase, folder: FolderCheck, book: BookOpen, handshake: Handshake, users: Users, building: Landmark,
  award: Award, globe: Globe, star: Star, trophy: Trophy, calendar: Calendar, download: Download,
};
const palette = ["#2f6bff", "#16a34a", "#f59e0b", "#db2777", "#7c3aed", "#0891b2", "#dc2626", "#ea580c"];

// Used only if the API can't be reached
const starter: StatRow[] = [
  ["services", "Services Offered", 0, "", "briefcase"], ["projects", "Projects Delivered", 40, "+", "folder"],
  ["publications", "Research Publications", 120, "+", "book"], ["happy_clients", "Trusted Clients", 150, "+", "handshake"],
  ["researchers", "Research Members", 500, "+", "users"], ["partners", "Partner Institutions", 25, "+", "building"],
].map(([key, label, value, suffix, icon]) => ({ key, label, value, suffix, icon, color: null, show_in_bar: true }) as StatRow);

export default function StatsBar() {
  const rows = useStatRows();
  const services = useServicesCount();
  const saved = useContent("heading.stats");
  const heading = saved?.title || "Zuvex Hub at a Glance";
  const items = rows ? rows.filter((r) => r.show_in_bar) : starter;
  if (!items.length) return null;

  return (
    <section className="numbers" aria-label={heading}>
      <div className="container">
        <SectionHeading eyebrow={saved?.subtitle || "OUR ACHIEVEMENTS"} title={heading} />
        <div className="numbers-card">
          <ul>
            {items.map((r, i) => {
              const Icon = icons[r.icon ?? ""] ?? Award;
              const color = r.color ?? palette[i % palette.length];
              const value = r.key === "services" && !r.value ? services || "—" : `${r.value.toLocaleString("en-US")}${r.suffix ?? ""}`;
              return (
                <li key={r.key}>
                  <span className="numbers-icon" style={{ color, background: `${color}1f` }}><Icon size={20} /></span>
                  <span>
                    <strong>{value}</strong>
                    <small>{r.label}</small>
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
