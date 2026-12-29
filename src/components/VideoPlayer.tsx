"use client";

import { useCallback, useState } from "react";
import type { Video } from "@/data/videos";

export function VideoPlayer({ video, start }: { video: Video; start?: number }) {
  // `request` changes on every click, so picking the same moment twice still seeks.
  const [seek, setSeek] = useState({ seconds: start ?? 0, request: start === undefined ? 0 : 1 });
  const [visible, setVisible] = useState(false);

  // Next.js can keep a previous page hidden instead of unmounting it.
  // Removing the iframe on hide stops audio from playing in the background.
  const trackVisibility = useCallback(() => {
    setVisible(true);
    return () => setVisible(false);
  }, []);

  const jumpTo = (seconds: number) => setSeek((s) => ({ seconds, request: s.request + 1 }));
  const total = video.duration.split(":").reduce((sum, part) => sum * 60 + Number(part), 0);

  const current = seek.request > 0 ? video.keyMoments.findIndex((m) => m.seconds === seek.seconds) : -1;
  const step = (by: number) => {
    const next = video.keyMoments[current + by];
    if (next) jumpTo(next.seconds);
  };

  const src = `https://www.youtube-nocookie.com/embed/${video.youtubeId}?start=${seek.seconds}&autoplay=${seek.request > 0 ? 1 : 0}`;

  return (
    <div ref={trackVisibility} className={video.keyMoments.length > 0 ? "lg:grid lg:grid-cols-3 lg:items-start lg:gap-8" : ""}>
      <div className="aspect-video overflow-hidden rounded-md bg-surface lg:col-span-2">
        {visible && (
          <iframe
            key={seek.request}
            src={src}
            title={video.title}
            className="h-full w-full"
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        )}
      </div>
      {video.keyMoments.length > 0 && (
        <section className="mt-5 lg:mt-0">
          <h2 className="font-semibold">Key Moments</h2>
          <div className="relative mx-2 my-3 h-6">
            <div className="absolute inset-x-0 top-1/2 h-px bg-white/20" />
            {video.keyMoments.map((moment) => (
              <button
                key={moment.seconds}
                type="button"
                onClick={() => jumpTo(moment.seconds)}
                aria-label={`Jump to ${moment.time}, ${moment.label}`}
                title={`${moment.time} ${moment.label}`}
                style={{ left: `${(moment.seconds / total) * 100}%` }}
                className="absolute top-0 h-6 w-2 -translate-x-1/2 cursor-pointer rounded-sm bg-accent hover:scale-y-125"
              />
            ))}
          </div>
          <div className="mb-3 flex items-center justify-between gap-2 text-sm">
            <button type="button" onClick={() => step(-1)} disabled={current <= 0} className="cursor-pointer text-accent disabled:opacity-30">← Prev</button>
            <p aria-live="polite" className="truncate text-muted">
              {current < 0 ? "Pick a moment" : `${current + 1}/${video.keyMoments.length} · ${video.keyMoments[current].category}`}
            </p>
            <button type="button" onClick={() => step(1)} disabled={current === video.keyMoments.length - 1} className="cursor-pointer text-accent disabled:opacity-30">Next →</button>
          </div>
          <ul className="grid max-h-96 gap-2 overflow-y-auto p-1 sm:grid-cols-2 lg:grid-cols-1">
            {video.keyMoments.map((moment) => (
              <li key={moment.seconds}>
                <button
                  type="button"
                  onClick={() => jumpTo(moment.seconds)}
                  aria-pressed={seek.request > 0 && seek.seconds === moment.seconds}
                  className="flex w-full cursor-pointer gap-3 rounded-md border border-white/10 bg-surface px-3 py-2 text-left text-sm hover:border-accent aria-pressed:border-accent"
                >
                  <span className="font-mono text-accent">{moment.time}</span>
                  {moment.label}
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
