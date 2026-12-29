import type { Metadata } from "next";
import Link from "next/link";
import { collections } from "@/data/collections";

export const metadata: Metadata = { title: "Collections | GameDEV Clips" };

export default function CollectionsPage() {
  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-8">
      <h1 className="text-3xl font-bold">Collections</h1>
      <ul className="mt-6 divide-y divide-white/10 border-y border-white/10">
        {collections.map((c) => (
          <li key={c.slug}>
            <Link href={`/collections/${c.slug}`} className="block py-6 hover:text-accent">
              <h2 className="text-2xl font-semibold">{c.title}</h2>
              <p className="mt-1 text-muted">{c.description} · {c.moments.length} moments</p>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
