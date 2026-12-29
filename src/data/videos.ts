export const games = ["VALORANT", "PUBG", "Minecraft", "EA SPORTS FC"] as const;
export type Game = (typeof games)[number];

export const categories = ["clutch", "ace", "sneaky", "mechanics", "goal", "fail"] as const;
export type Category = (typeof categories)[number];
export interface KeyMoment { time: string; seconds: number; label: string; category: Category }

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
    keyMoments: [
      { time: "0:00", seconds: 0, label: "PRX comeback against NRG", category: "clutch" },
      { time: "0:17", seconds: 17, label: "Talon vs PRX clutch", category: "clutch" },
      { time: "1:25", seconds: 85, label: "EDG vs BLG showdown", category: "clutch" },
      { time: "2:19", seconds: 139, label: "SEN vs PRX intense duel", category: "clutch" },
      { time: "2:51", seconds: 171, label: "DRX vs Team Secret", category: "clutch" },
      { time: "3:23", seconds: 203, label: "G2 Gozen dominant win", category: "clutch" },
      { time: "3:52", seconds: 232, label: "Sentinels vs LOUD", category: "clutch" },
      { time: "4:23", seconds: 263, label: "Guild vs T1", category: "clutch" },
      { time: "5:11", seconds: 311, label: "NRG vs Giants", category: "clutch" },
      { time: "6:06", seconds: 366, label: "G2 Gozen vs SMG", category: "clutch" },
      { time: "6:36", seconds: 396, label: "EG vs NRG nail-biter", category: "clutch" },
      { time: "7:17", seconds: 437, label: "Talon Esports vs Guild", category: "clutch" },
      { time: "7:37", seconds: 457, label: "LOUD vs NRG thriller", category: "clutch" },
      { time: "8:27", seconds: 507, label: "BBL Queens vs KNG", category: "clutch" },
      { time: "8:57", seconds: 537, label: "BBL vs Karmine Corp", category: "clutch" },
      { time: "9:33", seconds: 573, label: "100 Thieves vs FNC", category: "clutch" },
      { time: "9:56", seconds: 596, label: "Fnatic clutch performance", category: "clutch" },
      { time: "10:23", seconds: 623, label: "Karmine Corp vs NAVI", category: "clutch" },
      { time: "11:13", seconds: 673, label: "NRG vs LOUD epic finish", category: "clutch" },
      { time: "11:34", seconds: 694, label: "PRX vs G2 comeback", category: "clutch" },
      { time: "12:08", seconds: 728, label: "EDG vs TH Swiss round", category: "clutch" },
      { time: "12:40", seconds: 760, label: "Gen.G vs PRX", category: "clutch" },
      { time: "13:07", seconds: 787, label: "EDG vs T1 playoffs", category: "clutch" },
      { time: "13:38", seconds: 818, label: "SEN vs Team Liquid", category: "clutch" },
      { time: "14:00", seconds: 840, label: "G2 vs Talon showdown", category: "clutch" },
      { time: "14:31", seconds: 871, label: "Team Heretics vs G2", category: "clutch" },
      { time: "15:07", seconds: 907, label: "SEN vs LOUD Madrid", category: "clutch" },
      { time: "15:41", seconds: 941, label: "PRX vs LOUD nail-biter", category: "clutch" },
      { time: "16:13", seconds: 973, label: "EG vs PRX Champions", category: "clutch" },
      { time: "16:46", seconds: 1006, label: "EDG vs GIA decider", category: "clutch" },
      { time: "17:02", seconds: 1022, label: "G2 vs EDG Shanghai", category: "clutch" },
      { time: "17:20", seconds: 1040, label: "TS vs Talon", category: "clutch" },
      { time: "17:53", seconds: 1073, label: "TS vs NDG dramatic round", category: "clutch" },
      { time: "18:20", seconds: 1100, label: "100 Thieves vs PRX", category: "clutch" },
      { time: "18:59", seconds: 1139, label: "G2 vs T1 Grand Final", category: "clutch" },
      { time: "20:01", seconds: 1201, label: "EDG vs TH Champions", category: "clutch" },
      { time: "20:48", seconds: 1248, label: "FNC vs LOUD Lock//In", category: "clutch" },
      { time: "21:17", seconds: 1277, label: "GLD vs NAVI on Haven", category: "clutch" },
      { time: "21:52", seconds: 1312, label: "PRX vs EDG Madrid", category: "clutch" },
    ],
  },
  {
    id: "rogen-clutches", youtubeId: "nq5IKWmMW-0", game: "VALORANT", duration: "8:01", views: 272,
    title: "Why You're Losing Your Clutches, with ROGEN Highlights",
    creator: "ROGEN",
    description: "Clutch advice illustrated with ROGEN's highlights.",
    keyMoments: [
      { time: "3:33", seconds: 213, label: "1v4 clutch", category: "clutch" },
      { time: "6:25", seconds: 385, label: "Crisp headshot micro-adjustments", category: "mechanics" },
      { time: "7:10", seconds: 430, label: "1 HP final-round clutch", category: "clutch" },
    ],
  },
  {
    id: "jarso-1v4", youtubeId: "bClblCZCV4A", game: "VALORANT", duration: "14:27", views: 22911,
    title: "Tarik Couldn't Believe How Bad This 1v4 Clutch Was",
    creator: "Valorant by JARSO",
    description: "A daily round-up of popular VALORANT clips.",
    keyMoments: [
      { time: "0:18", seconds: 18, label: "Guardian ace", category: "ace" },
      { time: "0:57", seconds: 57, label: "Sneaky ace", category: "sneaky" },
      { time: "2:26", seconds: 146, label: "Yoru entry", category: "ace" },
      { time: "2:48", seconds: 168, label: "Sneaky Classic", category: "sneaky" },
      { time: "3:05", seconds: 185, label: "Reyna clutch", category: "clutch" },
      { time: "3:36", seconds: 216, label: "Eco clutch", category: "clutch" },
      { time: "4:48", seconds: 288, label: "NOOO", category: "fail" },
      { time: "5:00", seconds: 300, label: "Neon ace", category: "ace" },
      { time: "6:38", seconds: 398, label: "Sheriff clutch", category: "clutch" },
      { time: "7:27", seconds: 447, label: "Knifed", category: "fail" },
      { time: "9:03", seconds: 543, label: "Not today", category: "fail" },
      { time: "11:44", seconds: 704, label: "Ulted", category: "ace" },
    ],
  },
  {
    id: "godlike-1v5", youtubeId: "7gQNNpNUFGE", game: "VALORANT", duration: "31:40", views: 23965,
    title: "VALORANT But Only Godlike 1v5s",
    creator: "VALORANT - Protatomonster",
    description: "1v5 comebacks and aces.",
    keyMoments: [],
  },
  {
    id: "vct-aces", youtubeId: "rAuPIQUJLHk", game: "VALORANT", duration: "11:31", views: 101985,
    title: "26 Insane VALORANT Aces That Deserve Another Watch",
    creator: "VALORANT Champions Tour",
    description: "Aces from the VALORANT Champions Tour.",
    keyMoments: [
      { time: "0:00", seconds: 0, label: "Aggressive opening plays", category: "ace" },
      { time: "1:31", seconds: 91, label: "Utility and raw aim", category: "ace" },
      { time: "2:11", seconds: 131, label: "Clutching under pressure", category: "ace" },
      { time: "3:01", seconds: 181, label: "Strategic team maneuvers", category: "ace" },
      { time: "3:51", seconds: 231, label: "Defensive mastery", category: "ace" },
      { time: "5:05", seconds: 305, label: "Mid-round adaptability", category: "ace" },
      { time: "6:00", seconds: 360, label: "Aggressive site retakes", category: "ace" },
      { time: "6:55", seconds: 415, label: "Duelist dominance", category: "ace" },
      { time: "8:00", seconds: 480, label: "Late-game clutch heroics", category: "ace" },
      { time: "9:03", seconds: 543, label: "Precision in the zone", category: "ace" },
      { time: "10:20", seconds: 620, label: "Grand finale highlights", category: "ace" },
    ],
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
    keyMoments: [
      { time: "0:00", seconds: 0, label: "#20 Julián Álvarez", category: "goal" },
      { time: "5:21", seconds: 321, label: "#7 Messi (Inter Miami)", category: "goal" },
      { time: "7:47", seconds: 467, label: "#2 Messi (Argentina)", category: "goal" },
      { time: "8:25", seconds: 505, label: "#1 Kvaratskhelia (PSG)", category: "goal" },
    ],
  },
  {
    id: "fc26-top-50", youtubeId: "cK2PE3y3i7I", game: "EA SPORTS FC", duration: "17:39", views: 100,
    title: "FC 26: Top 50 Goals",
    creator: "Tech Vanced Gamer",
    description: "Long shots, free kicks and late winners.",
    keyMoments: [],
  },
  {
    id: "fc27-best-goals", youtubeId: "v-bm6ia_aS4", game: "EA SPORTS FC", duration: "8:07", views: 710471,
    title: "FC 27 | TOP 20 GOALS #1 (INSANE)",
    creator: "Noori",
    description: "A countdown of standout FC 27 goals.",
    keyMoments: [
      { time: "0:00", seconds: 0, label: "Opening highlights", category: "goal" },
      { time: "1:04", seconds: 64, label: "Champions League drama", category: "goal" },
      { time: "2:19", seconds: 139, label: "League competition action", category: "goal" },
      { time: "3:34", seconds: 214, label: "Special strikes and set pieces", category: "goal" },
      { time: "5:11", seconds: 311, label: "Star players and iconic goals", category: "goal" },
    ],
  },
];
