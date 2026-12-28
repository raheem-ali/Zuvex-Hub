"use client";
import { Briefcase, FolderCheck, BookOpen, Handshake, Users, Landmark } from "lucide-react";
import { useStats, useServicesCount, type StatKey } from "./StatsProvider";

const items: { label: string; icon: typeof Users; key?: StatKey }[] = [
  { label: "Services Offered", icon: Briefcase },
  { label: "Projects Delivered", icon: FolderCheck, key: "projects" },
  { label: "Research Publications", icon: BookOpen, key: "publications" },
  { label: "Trusted Clients", icon: Handshake, key: "happy_clients" },
  { label: "Research Members", icon: Users, key: "researchers" },
  { label: "Partner Institutions", icon: Landmark, key: "partners" },
];

export default function StatsBar() {
  const stats = useStats();
  const services = useServicesCount();
  return (
    <section className="numbers" aria-label="Zuvex Hub in Numbers">
      <div className="container">
        <div className="numbers-card">
          <h2>Zuvex Hub in Numbers</h2>
          <ul>
            {items.map(({ label, icon: Icon, key }) => (
              <li key={label}>
                <span className="numbers-icon"><Icon size={20} /></span>
                <span>
                  <strong>{key ? `${stats[key].value.toLocaleString("en-US")}${stats[key].suffix}` : services || "—"}</strong>
                  <small>{label}</small>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
