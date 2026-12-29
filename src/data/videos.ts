export const games = ["VALORANT", "PUBG", "Minecraft", "EA SPORTS FC"] as const;
export type Game = (typeof games)[number];

export interface KeyMoment { time: string; seconds: number; label: string }

export interface Video {
  id: string;
  youtubeId: string;
  title: string;
  creator: string;
  game: Game;
  duration: string;
  /** Snapshot taken 29 Dec 2026, not live. */
  views: number;
  description: string;
  keyMoments: KeyMoment[];
}

export const videos: Video[] = [
  {
    id: "vct-clutches", youtubeId: "r6J2dxT0Ay4", game: "VALORANT", duration: "22:52", views: 362253,
    title: "40 Jaw-Dropping Clutches From The Past 5 Years",
    creator: "VALORANT Champions Tour",
    description: "Five years of clutch rounds from the official esports channel.",
    keyMoments: [],
  },
  {
    id: "rogen-clutches", youtubeId: "nq5IKWmMW-0", game: "VALORANT", duration: "8:01", views: 272,
    title: "Why You're Losing Your Clutches, with ROGEN Highlights",
    creator: "ROGEN",
    description: "Clutch advice illustrated with ROGEN's highlights.",
    keyMoments: [{ time: "3:33", seconds: 213, label: "1v4 clutch" }, { time: "6:25", seconds: 385, label: "Crisp headshot micro-adjustments" }, { time: "7:10", seconds: 430, label: "1 HP final-round clutch" }],
  },
  {
    id: "jarso-1v4", youtubeId: "bClblCZCV4A", game: "VALORANT", duration: "14:27", views: 22911,
    title: "Tarik Couldn't Believe How Bad This 1v4 Clutch Was",
    creator: "Valorant by JARSO",
    description: "A daily round-up of popular VALORANT clips.",
    keyMoments: [{ time: "0:17", seconds: 17, label: "Daily highlights start" }],
  },
  {
    id: "godlike-1v5", youtubeId: "7gQNNpNUFGE", game: "VALORANT", duration: "31:40", views: 23965,
    title: "VALORANT But Only Godlike 1v5s",
    creator: "VALORANT - Protatomonster",
    description: "1v5 comebacks and aces.",
    keyMoments: [],
  },
  {
    id: "pubg-top-30", youtubeId: "yn_soDnnda8", game: "PUBG", duration: "9:33", views: 340,
    title: "PUBG: Battlegrounds Top 30 Clips",
    creator: "Codered",
    description: "Thirty clips, chaptered and credited to their creators.",
    keyMoments: [],
  },
  {
    id: "pubg-moments-584", youtubeId: "niXpfzayHmw", game: "PUBG", duration: "14:20", views: 7904,
    title: "PUBG: Funny & Awesome Moments 584",
    creator: "PUBG HIGH",
    description: "Funny and impressive community moments.",
    keyMoments: [],
  },
  {
    id: "pubg-mobile-m416", youtubeId: "aDMoePhzJa4", game: "PUBG", duration: "12:24", views: 89891,
    title: "M416 Best Moments in PUBG Mobile",
    creator: "KingAnBru",
    description: "PUBG Mobile highlights.",
    keyMoments: [],
  },
  {
    id: "minecraft-funny", youtubeId: "TZmAQpUZdDQ", game: "Minecraft", duration: "19:51", views: 25000,
    title: "Minecraft TikTok Has Some Seriously Funny Moments",
    creator: "Let's Focus on Minecraft",
    description: "A compilation crediting several creators.",
    keyMoments: [],
  },
  {
    id: "couriway-clutches", youtubeId: "jSqPs3Q2_ak", game: "Minecraft", duration: "5:07", views: 28048,
    title: "Couriway's Last-Minute Speedrun Clutches",
    creator: "4Bed-Studios",
    description: "Five minutes of Couriway escaping at the last moment.",
    keyMoments: [],
  },
  {
    id: "fc26-top-20", youtubeId: "N-ejFheFa1U", game: "EA SPORTS FC", duration: "8:52", views: 13838,
    title: "FC 26: Top 20 Impossible Goals",
    creator: "Aapka Gamer",
    description: "A countdown of twenty FC 26 goals.",
    keyMoments: [{ time: "0:00", seconds: 0, label: "#20 Julián Álvarez" }, { time: "5:21", seconds: 321, label: "#7 Messi (Inter Miami)" }, { time: "7:47", seconds: 467, label: "#2 Messi (Argentina)" }, { time: "8:25", seconds: 505, label: "#1 Kvaratskhelia (PSG)" }],
  },
  {
    id: "fc26-top-50", youtubeId: "cK2PE3y3i7I", game: "EA SPORTS FC", duration: "17:39", views: 100,
    title: "FC 26: Top 50 Goals",
    creator: "Tech Vanced Gamer",
    description: "Long shots, free kicks and late winners.",
    keyMoments: [],
  },
];
