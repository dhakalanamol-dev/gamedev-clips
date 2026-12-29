import Link from "next/link";
import { Thumbnail } from "@/components/Thumbnail";
import type { Moment } from "@/data/moments";

export function MomentCard({ moment }: { moment: Moment }) {
  return (
    <Link href={`/watch/${moment.videoId}?t=${moment.seconds}`} className="group block">
      <div className="relative aspect-video overflow-hidden rounded-md bg-surface">
        <Thumbnail src={`https://i.ytimg.com/vi/${moment.youtubeId}/hqdefault.jpg`} alt="" fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
        <span className="absolute bottom-2 right-2 rounded bg-black/80 px-1.5 py-0.5 font-mono text-xs">{moment.time}</span>
      </div>
      <h3 className="mt-3 font-semibold group-hover:text-accent">{moment.label}</h3>
      <p className="mt-1 text-sm text-muted">{moment.game} · {moment.category} · {moment.creator}</p>
    </Link>
  );
}
