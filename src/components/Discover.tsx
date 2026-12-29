"use client";

import { useState } from "react";
import { VideoCard } from "@/components/VideoCard";
import { games, type Game, type Video } from "@/data/videos";

export function Discover({ videos }: { videos: Video[] }) {
  const [game, setGame] = useState<Game | "All">("All");

  const [query, setQuery] = useState("");

  const term = query.trim().toLowerCase();
  const results = videos.filter(
    (v) => (game === "All" || v.game === game) && `${v.title} ${v.creator}`.toLowerCase().includes(term),
  );
  const reset = () => { setGame("All"); setQuery(""); };

  return (
    <section id="discover" className="mt-12 scroll-mt-20">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-2xl font-semibold">Discover</h2>
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Search by title or creator"
          placeholder="Search title or creator"
          className="w-full rounded-sm border border-white/15 bg-surface px-3 py-2 text-sm sm:w-64"
        />
      </div>
      <div className="mb-8 mt-4 flex gap-6 overflow-x-auto border-b border-white/10">
        {(["All", ...games] as const).map((g) => (
          <button
            key={g}
            type="button"
            onClick={() => setGame(g)}
            aria-pressed={game === g}
            className="shrink-0 cursor-pointer border-b-2 border-transparent px-1 py-3 font-mono text-xs uppercase tracking-wider text-muted hover:text-accent aria-pressed:border-accent aria-pressed:text-inherit"
          >
            {g}
          </button>
        ))}
      </div>
      {results.length === 0 && (
        <p role="status" className="text-muted">
          No clips match.{" "}
          <button type="button" onClick={reset} className="cursor-pointer text-accent underline">Clear filters</button>
        </p>
      )}
      <ul className="grid gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
        {results.map((video) => (
          <li key={video.id}><VideoCard video={video} /></li>
        ))}
      </ul>
    </section>
  );
}
