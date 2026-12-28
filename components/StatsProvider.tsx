"use client";
import { createContext, useContext } from "react";

// Used only if the API can't be reached
const defaults = {
  researchers: { value: 500, suffix: "+" },
  publications: { value: 120, suffix: "+" },
  projects: { value: 40, suffix: "+" },
  partners: { value: 25, suffix: "+" },
  countries: { value: 12, suffix: "" },
  member_satisfaction: { value: 98, suffix: "%" },
  happy_clients: { value: 150, suffix: "+" },
  years: { value: 5, suffix: "+" },
  client_satisfaction: { value: 98, suffix: "%" },
  research_events: { value: 35, suffix: "+" },
  authors: { value: 25, suffix: "+" },
  areas: { value: 10, suffix: "+" },
  downloads: { value: 500, suffix: "+" },
};

export type StatKey = keyof typeof defaults;
export type StatRow = { key: string; value: number; suffix: string | null };

const Ctx = createContext<typeof defaults>(defaults);

const ServicesCtx = createContext(0);

export default function StatsProvider({ rows, services, children }: { rows: StatRow[] | null; services: number; children: React.ReactNode }) {
  const stats = { ...defaults };
  rows?.forEach((r) => {
    if (r.key in stats) stats[r.key as StatKey] = { value: r.value, suffix: r.suffix ?? "" };
  });
  return (
    <ServicesCtx.Provider value={services}>
      <Ctx.Provider value={stats}>{children}</Ctx.Provider>
    </ServicesCtx.Provider>
  );
}

export const useStats = () => useContext(Ctx);
export const useServicesCount = () => useContext(ServicesCtx);
