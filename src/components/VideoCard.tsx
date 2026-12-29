import Image from "next/image";
import Link from "next/link";
import type { Video } from "@/data/videos";

export function VideoCard({ video, featured = false }: { video: Video; featured?: boolean }) {
  return (
    <Link href={`/watch/${video.id}`} className={`group block ${featured ? "md:grid md:grid-cols-5 md:items-center md:gap-8" : ""}`}>
      <div className={`relative aspect-video overflow-hidden rounded-md bg-surface ${featured ? "md:col-span-3" : ""}`}>
        <Image
          src={`https://i.ytimg.com/vi/${video.youtubeId}/hqdefault.jpg`}
          alt=""
          fill
          preload={featured}
          sizes={featured ? "(min-width: 768px) 60vw, 100vw" : "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"}
          className="object-cover"
        />
        <span className="absolute bottom-2 right-2 rounded bg-black/80 px-1.5 py-0.5 text-xs">{video.duration}</span>
      </div>
      <div className={featured ? "mt-3 md:col-span-2 md:mt-0" : "mt-3"}>
        {featured && <p className="mb-2 text-sm font-medium text-accent">Community pick</p>}
        <h3 className={`font-semibold group-hover:text-accent ${featured ? "text-2xl md:text-3xl" : "line-clamp-2"}`}>{video.title}</h3>
        <p className="mt-1 text-sm text-muted">{video.creator} · {video.game}</p>
        {video.keyMoments.length > 0 && <p className="mt-1 text-sm text-muted">{video.keyMoments.length} key {video.keyMoments.length === 1 ? "moment" : "moments"}</p>}
      </div>
    </Link>
  );
}
