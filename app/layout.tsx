import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import ScrollEffects from "../components/ScrollEffects";
import Header from "../components/Header";
import StatsProvider from "../components/StatsProvider";
import { getStats, getServices } from "../lib/content";
import Footer from "../components/Footer";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Zuvex Hub | One Hub, Many Solutions",
  description:
    "Zuvex Hub empowers businesses, researchers, and innovators with integrated solutions in technology, research, design, and digital transformation.",
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const [rows, services] = await Promise.all([getStats(), getServices()]);
  const stats = [...(rows ?? []), { key: "services", value: services?.length ?? 0, suffix: "" }];
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <ScrollEffects />
        <Header />
        <StatsProvider rows={stats}>{children}</StatsProvider>
        <Footer />
      </body>
    </html>
  );
}