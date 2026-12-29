import type { Metadata } from "next";
import Image from "next/image";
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
        <header className="sticky top-0 z-20 border-b border-white/10 bg-[#171918]">
          <nav className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4">
            <Link href="/" className="flex items-center gap-2 font-semibold">
              <span aria-hidden className="rounded-sm bg-accent px-1.5 text-sm font-bold text-black">GG</span>
              GameDEV Clips
            </Link>
            <Link href="/#discover" className="text-sm text-muted hover:text-accent">Discover</Link>
          </nav>
        </header>
        {children}
        <footer className="mt-16 border-t border-white/10">
          <a
            href="https://www.instagram.com/dwit_gaming_club"
            target="_blank"
            rel="noreferrer"
            className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-6 text-sm text-muted hover:text-accent"
          >
            <Image src="/dwit-logo.png" alt="" width={40} height={40} className="opacity-90 invert" />
            Built for DWIT Gaming Club
          </a>
        </footer>
      </body>
    </html>
  );
}
