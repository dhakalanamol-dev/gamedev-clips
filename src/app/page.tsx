import Link from "next/link";
import { VideoCard } from "@/components/VideoCard";
import { videos } from "@/data/videos";

export default function Home() {
  const [featured, ...rest] = videos;
  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-8">
      <section className="border-b border-white/10 pb-12">
        <p className="flex justify-between gap-4 font-mono text-xs uppercase tracking-widest text-muted">
          <span className="text-accent">Featured / 001</span><span>Community pick</span>
        </p>
        <h1 className="mt-4 text-4xl font-bold uppercase tracking-tight md:text-6xl">The art of the clutch.</h1>
        <p className="mb-6 mt-2 text-muted">Where every great play has a story.</p>
        <VideoCard video={featured} featured />
        <Link href={`/watch/${featured.id}`} className="mt-5 inline-block font-mono text-sm uppercase text-accent hover:underline">Watch feature ↗</Link>
      </section>
      <h2 className="mb-5 mt-12 text-lg font-semibold">Discover</h2>
      <ul className="grid gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
        {rest.map((video) => (
          <li key={video.id}><VideoCard video={video} /></li>
        ))}
      </ul>
    </main>
  );
}
