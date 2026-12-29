"use client";

import Link from "next/link";
import { useState } from "react";
import { Thumbnail } from "@/components/Thumbnail";
import type { Moment } from "@/data/moments";
import { categories, games } from "@/data/videos";

export function MomentExplorer({ moments }: { moments: Moment[] }) {
  const [game, setGame] = useState("All games");
  const [category, setCategory] = useState("All types");
  const [query, setQuery] = useState("");
  const [view, setView] = useState<"video" | "all">("video");

  const term = query.trim().toLowerCase();
  const results = moments.filter(
    (m) =>
      (game === "All games" || m.game === game) &&
      (category === "All types" || m.category === category) &&
      `${m.label} ${m.creator} ${m.videoTitle}`.toLowerCase().includes(term),
  );
  const field = "rounded-sm border border-white/15 bg-surface px-3 py-2 text-sm";

  return (
    <>
      <div className="my-6 flex flex-wrap gap-3">
        <input type="search" aria-label="Search moments" placeholder="Search moments or creators" value={query} onChange={(e) => setQuery(e.target.value)} className={`${field} w-full sm:w-72`} />
        <select aria-label="Game" value={game} onChange={(e) => setGame(e.target.value)} className={field}>
          {["All games", ...games].map((g) => <option key={g}>{g}</option>)}
        </select>
        <select aria-label="Moment type" value={category} onChange={(e) => setCategory(e.target.value)} className={field}>
          {["All types", ...categories].map((c) => <option key={c}>{c}</option>)}
        </select>
      </div>
      <p role="status" className="mb-4 font-mono text-xs uppercase text-muted">{results.length} moments</p>
      <div role="group" aria-label="View" className="mb-4 flex gap-6 border-b border-white/10">
        {([["video", "By video"], ["all", "All moments"]] as const).map(([value, name]) => (
          <button key={value} type="button" onClick={() => setView(value)} aria-pressed={view === value} className="cursor-pointer border-b-2 border-transparent py-2 font-mono text-xs uppercase tracking-wider text-muted hover:text-accent aria-pressed:border-accent aria-pressed:text-inherit">
            {name}
          </button>
        ))}
      </div>
      {view === "all" && (
        <ul className="divide-y divide-white/10">
          {results.map((m) => (
            <li key={m.id}>
              <Link href={`/watch/${m.videoId}?t=${m.seconds}`} className="flex items-baseline gap-4 py-3 hover:text-accent">
                <span className="w-12 shrink-0 font-mono text-sm text-accent">{m.time}</span>
                <span className="flex-1">{m.label}</span>
                <span className="text-right text-xs text-muted">{m.game} · {m.category}<span className="hidden sm:inline"> · {m.creator}</span></span>
              </Link>
            </li>
          ))}
        </ul>
      )}
      {view === "video" && [...new Set(results.map((m) => m.videoId))].map((videoId) => {
        const group = results.filter((m) => m.videoId === videoId);
        const { youtubeId, videoTitle, creator, game } = group[0];
        return (
          <section key={videoId} className="border-t border-white/10 py-8">
            <div className="mb-4 flex items-center gap-4">
              <div className="relative aspect-video w-28 shrink-0 overflow-hidden rounded-md bg-surface sm:w-44">
                <Thumbnail src={`https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg`} alt="" fill sizes="176px" className="object-cover" />
              </div>
              <div>
                <h2 className="font-semibold">{videoTitle}</h2>
                <p className="mt-1 text-sm text-muted">{creator} · {game} · {group.length} shown</p>
              </div>
            </div>
            <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {group.map((m) => (
                <li key={m.id}>
                  <Link href={`/watch/${videoId}?t=${m.seconds}`} className="flex h-full items-baseline gap-3 rounded-md border border-white/10 bg-surface px-3 py-2 text-sm hover:border-accent">
                    <span className="w-11 shrink-0 font-mono text-accent">{m.time}</span>
                    <span className="flex-1">{m.label}</span>
                    <span className="text-xs text-muted">{m.category}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </>
  );
}
