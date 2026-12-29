import { moments } from "./moments";

const pick = (ids: string[]) =>
  ids.map((id) => {
    const moment = moments.find((m) => m.id === id);
    // Fails the build if a curated reference goes stale.
    if (!moment) throw new Error(`Unknown moment: ${id}`);
    return moment;
  });

export const collections = [
  {
    slug: "clutch-or-nothing",
    title: "Clutch or Nothing",
    description: "Rounds that should have been lost.",
    moments: pick(["rogen-clutches:213", "jarso-1v4:398", "vct-clutches:1139", "rogen-clutches:430", "jarso-1v4:216", "vct-clutches:694"]),
  },
  {
    slug: "highlight-reel",
    title: "Highlight Reel",
    description: "Aces and goals worth a replay.",
    moments: pick(["jarso-1v4:18", "fc26-top-20:505", "jarso-1v4:300", "fc26-top-20:467", "jarso-1v4:704", "fc26-top-20:321"]),
  },
];
