import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { VideoCard } from "@/components/VideoCard";
import { LinkedPlayer } from "@/components/LinkedPlayer";
import { VideoPlayer } from "@/components/VideoPlayer";
import { videos } from "@/data/videos";

type Props = { params: Promise<{ id: string }> };

const findVideo = (id: string) => videos.find((v) => v.id === id);

export function generateStaticParams() {
  return videos.map(({ id }) => ({ id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const video = findVideo((await params).id);
  return { title: video ? `${video.title} | GameDEV Clips` : "Video not found | GameDEV Clips" };
}

async function Watch({ params }: Props) {
  const video = findVideo((await params).id);
  if (!video) notFound();
  const related = videos.filter((v) => v.game === video.game && v.id !== video.id).slice(0, 3);

  return (
    <>
      <div className={video.keyMoments.length > 0 ? "" : "mx-auto max-w-4xl"}>
        <Suspense fallback={<VideoPlayer video={video} />}>
          <LinkedPlayer video={video} />
        </Suspense>
        <h1 className="mt-6 text-2xl font-semibold">{video.title}</h1>
        <p className="mt-1 text-sm text-muted">
          {video.creator} · {video.game} · {video.views.toLocaleString("en-US")} views (29 Dec 2026)
        </p>
        <p className="mt-4">{video.description}</p>
      </div>
      {related.length > 0 && (
        <section className="mt-12">
          <h2 className="mb-5 text-lg font-semibold">More {video.game}</h2>
          <ul className="grid gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((v) => (
              <li key={v.id}><VideoCard video={v} /></li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}

export default function WatchPage({ params }: Props) {
  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-8">
      <Suspense fallback={<p className="text-muted">Loading video…</p>}>
        <Watch params={params} />
      </Suspense>
    </main>
  );
}
