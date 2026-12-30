import type { Metadata } from "next";
import SiteContentProvider from "../components/SiteContent";
import { Sora } from "next/font/google";
import "./globals.css";
import ScrollEffects from "../components/ScrollEffects";
import Header from "../components/Header";
import StatsProvider from "../components/StatsProvider";
import { getStats, getNews, getServices, getPages } from "../lib/content";
import Footer from "../components/Footer";

const sora = Sora({ variable: "--font-sora", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Zuvex Hub | One Hub, Many Solutions",
  description:
    "Zuvex Hub empowers businesses, researchers, and innovators with integrated solutions in technology, research, design, and digital transformation.",
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const [stats, news, services, pages] = await Promise.all([getStats(), getNews(), getServices(), getPages()]);
  return (
    <html lang="en" className={`${sora.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <ScrollEffects />
        <Header news={(news ?? []).slice(0, 6)} />
        <SiteContentProvider rows={pages ?? []}>
        <StatsProvider rows={stats} services={services?.length ?? 0}>{children}</StatsProvider>
        <Footer />
        </SiteContentProvider>
      </body>
    </html>
  );
}