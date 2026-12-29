"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";

function subscribe(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true });
  return () => window.removeEventListener("scroll", onChange);
}

export function Header() {
  // Re-renders only when this boolean flips, not on every scrolled pixel.
  const scrolled = useSyncExternalStore(subscribe, () => window.scrollY > 24, () => false);

  return (
    // The outer height never changes, so the page doesn't jump while the bar morphs.
    <header
      className={`sticky top-0 z-20 h-16 border-b transition-colors motion-reduce:transition-none ${
        scrolled ? "pointer-events-none border-transparent" : "border-white/10 bg-[#171918]"
      }`}
    >
      <nav
        className={`pointer-events-auto mx-auto flex items-center justify-between gap-4 border transition-all duration-300 motion-reduce:transition-none ${
          scrolled
            ? "mt-2 h-12 max-w-[min(24rem,calc(100%-2rem))] rounded-full border-white/15 bg-surface px-5"
            : "h-full max-w-6xl rounded-none border-transparent px-4"
        }`}
      >
        <Link href="/" className="flex items-center gap-2 font-semibold">
          <span aria-hidden className="rounded-sm bg-accent px-1.5 text-sm font-bold text-black">GG</span>
          GameDEV Clips
        </Link>
        <Link href="/#discover" className="text-sm text-muted hover:text-accent">Discover</Link>
      </nav>
    </header>
  );
}
