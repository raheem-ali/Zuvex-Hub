"use client";
import { Briefcase, FolderCheck, BookOpen, Handshake, Users, Landmark } from "lucide-react";
import { useStats, type StatKey } from "./StatsProvider";

const items: [StatKey, string, typeof Users][] = [
  ["services", "Services Offered", Briefcase], ["projects", "Projects Delivered", FolderCheck],
  ["publications", "Research Publications", BookOpen], ["happy_clients", "Trusted Clients", Handshake],
  ["researchers", "Research Members", Users], ["partners", "Partner Institutions", Landmark],
];

export default function StatsBand() {
  const nums = useStats();
  return (
    <section className="pf-stats-strip">
      <div className="container">
        <div className="pf-stats-card pf-stats-card--6">
          {/* <h3 style={{ gridColumn: "1 / -1", textAlign: "center" }}>Zuvex Hub in Numbers</h3> */}
          {items.map(([key, label, Icon]) => (
            <div className="pf-stat" key={key}>
              <div className="pf-stat-icon"><Icon size={22} /></div>
              <div>
                <div className="num">{nums[key].value ? nums[key].value.toLocaleString("en-US") + nums[key].suffix : "—"}</div>
                <div className="label">{label}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
