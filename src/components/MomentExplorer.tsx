"use client";

import { useState } from "react";
import { MomentCard } from "@/components/MomentCard";
import type { Moment } from "@/data/moments";
import { categories, games } from "@/data/videos";

export function MomentExplorer({ moments }: { moments: Moment[] }) {
  const [game, setGame] = useState("All games");
  const [category, setCategory] = useState("All types");
  const [query, setQuery] = useState("");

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
      <ul className="grid gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
        {results.map((m) => <li key={m.id}><MomentCard moment={m} /></li>)}
      </ul>
    </>
  );
}
