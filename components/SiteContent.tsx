"use client";
import { createContext, useContext } from "react";
import type { PageContent } from "../lib/content";

const Ctx = createContext<PageContent[]>([]);

export default function SiteContentProvider({ rows, children }: { rows: PageContent[]; children: React.ReactNode }) {
  return <Ctx.Provider value={rows}>{children}</Ctx.Provider>;
}

/** Text and picture set in the dashboard under "Page banners". */
export const useContent = (key: string) => useContext(Ctx).find((r) => r.key === key);
