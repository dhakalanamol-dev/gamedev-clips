import { VideoCard } from "@/components/VideoCard";
import { videos } from "@/data/videos";

export default function Home() {
  const [featured, ...rest] = videos;
  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-8">
      <h1 className="sr-only">Discover gaming clips</h1>
      <VideoCard video={featured} featured />
      <h2 className="mb-5 mt-12 text-lg font-semibold">Discover</h2>
      <ul className="grid gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
        {rest.map((video) => (
          <li key={video.id}><VideoCard video={video} /></li>
        ))}
      </ul>
    </main>
  );
}
