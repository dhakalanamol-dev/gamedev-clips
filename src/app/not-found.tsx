import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-16">
      <h1 className="text-2xl font-semibold">Clip not found</h1>
      <p className="mt-2 text-muted">This video doesn’t exist or was removed.</p>
      <Link href="/" className="mt-6 inline-block text-accent underline">Back to Discover</Link>
    </main>
  );
}
