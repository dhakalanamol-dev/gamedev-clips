import { notFound } from "next/navigation";
import { Suspense } from "react";
import { MomentCard } from "@/components/MomentCard";
import { collections } from "@/data/collections";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return collections.map(({ slug }) => ({ slug }));
}

async function Collection({ params }: Props) {
  const { slug } = await params;
  const collection = collections.find((c) => c.slug === slug);
  if (!collection) notFound();
  return (
    <>
      <h1 className="text-3xl font-bold">{collection.title}</h1>
      <p className="mb-8 mt-2 text-muted">{collection.description}</p>
      <ul className="grid gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
        {collection.moments.map((m) => <li key={m.id}><MomentCard moment={m} /></li>)}
      </ul>
    </>
  );
}

export default function CollectionPage({ params }: Props) {
  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-8">
      <Suspense fallback={<p className="text-muted">Loading…</p>}>
        <Collection params={params} />
      </Suspense>
    </main>
  );
}
