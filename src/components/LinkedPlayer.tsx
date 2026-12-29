"use client";

import { useSearchParams } from "next/navigation";
import { VideoPlayer } from "@/components/VideoPlayer";
import type { Video } from "@/data/videos";

export function LinkedPlayer({ video }: { video: Video }) {
  const t = useSearchParams().get("t");
  // URL input is untrusted: only accept a time that matches a known moment.
  const start = video.keyMoments.find((m) => String(m.seconds) === t)?.seconds;
  return <VideoPlayer key={`${video.id}:${start}`} video={video} start={start} />;
}
