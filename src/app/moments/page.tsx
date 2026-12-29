import type { Metadata } from "next";
import { MomentExplorer } from "@/components/MomentExplorer";
import { moments } from "@/data/moments";

export const metadata: Metadata = { title: "Moments | GameDEV Clips" };

export default function MomentsPage() {
  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-8">
      <h1 className="text-3xl font-bold">Moments</h1>
      <MomentExplorer moments={moments} />
    </main>
  );
}
