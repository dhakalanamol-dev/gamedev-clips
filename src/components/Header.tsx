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
            ? "mt-2 h-12 max-w-[min(30rem,calc(100%-2rem))] rounded-full border-white/20 bg-surface/65 px-5 shadow-[inset_0_1px_0_rgb(255_255_255/0.18),0_8px_24px_rgb(0_0_0/0.35)] backdrop-blur-xl backdrop-saturate-150"
            : "h-full max-w-6xl rounded-none border-transparent px-4"
        }`}
      >
        <Link href="/" className="flex items-center gap-2 font-semibold">
          <span aria-hidden className="rounded-sm bg-accent px-1.5 text-sm font-bold text-black">GG</span>
          GameDEV Clips
        </Link>
        <div className={`flex gap-3 text-xs sm:gap-4 sm:text-sm ${scrolled ? "" : "text-muted"}`}>
          <Link href="/moments" className="hover:text-accent">Moments</Link>
          <Link href="/collections" className="hover:text-accent">Collections</Link>
        </div>
      </nav>
    </header>
  );
}
