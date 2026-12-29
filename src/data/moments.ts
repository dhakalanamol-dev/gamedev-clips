import { videos } from "./videos";

// A moment is a reference into a video, so video details are never duplicated.
export const moments = videos.flatMap((video) =>
  video.keyMoments.map((m) => ({
    ...m,
    id: `${video.id}:${m.seconds}`,
    videoId: video.id,
    videoTitle: video.title,
    youtubeId: video.youtubeId,
    creator: video.creator,
    game: video.game,
  })),
);
export type Moment = (typeof moments)[number];
