"use client";

import { useCallback, useState } from "react";
import type { Video } from "@/data/videos";

export function VideoPlayer({ video }: { video: Video }) {
  // `request` changes on every click, so picking the same moment twice still seeks.
  const [seek, setSeek] = useState({ seconds: 0, request: 0 });
  const [visible, setVisible] = useState(false);

  // Next.js can keep a previous page hidden instead of unmounting it.
  // Removing the iframe on hide stops audio from playing in the background.
  const trackVisibility = useCallback(() => {
    setVisible(true);
    return () => setVisible(false);
  }, []);

  const src = `https://www.youtube-nocookie.com/embed/${video.youtubeId}?start=${seek.seconds}&autoplay=${seek.request > 0 ? 1 : 0}`;

  return (
    <div ref={trackVisibility}>
      <div className="aspect-video overflow-hidden rounded-md bg-surface">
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
        <section className="mt-5">
          <h2 className="mb-3 font-semibold">Key Moments</h2>
          <ul className="grid gap-2 sm:grid-cols-2">
            {video.keyMoments.map((moment) => (
              <li key={moment.seconds}>
                <button
                  type="button"
                  onClick={() => setSeek((s) => ({ seconds: moment.seconds, request: s.request + 1 }))}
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
