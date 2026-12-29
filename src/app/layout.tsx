import type { Metadata } from "next";
import Link from "next/link";
import { Geist, Geist_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";

const body = Geist({ subsets: ["latin"], variable: "--font-body" });
const display = Space_Grotesk({ subsets: ["latin"], variable: "--font-heading" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-meta" });

export const metadata: Metadata = {
  title: "GameDEV Clips",
  description: "Discover gameplay by game and jump straight to the best moments.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${body.variable} ${display.variable} ${mono.variable}`}>
      <body className="min-h-screen antialiased">
        <header className="border-b border-white/10">
          <nav className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4">
            <Link href="/" className="flex items-center gap-2 font-semibold">
              <span aria-hidden className="rounded-sm bg-accent px-1.5 text-sm font-bold text-black">GG</span>
              GameDEV Clips
            </Link>
            <Link href="/#discover" className="text-sm text-muted hover:text-accent">Discover</Link>
          </nav>
        </header>
        {children}
      </body>
    </html>
  );
}
