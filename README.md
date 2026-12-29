# GameDEV Clips

A curated gaming video hub where players discover gameplay by game and jump straight to the best moments.

**Live:** https://gamedev-clips.vercel.app

## Why GameDEV Clips?
Gaming content is spread across countless videos, creators and platforms. Finding a particular clutch, goal or memorable gameplay moment often means searching through an entire video.

GameDEV Clips explores a more focused approach to gaming content discovery: organising videos around their games while making individual highlights directly accessible.

Built for DWIT Gaming Club, the project combines video discovery, timestamp-based navigation and manually curated collections into one experience.

The goal was not simply to recreate a video-sharing platform, but to experiment with a different way of discovering and exploring gaming content.

## Features
- Featured community pick and a responsive video grid
- Search by title or creator, combined with game filters
- Watch pages with related videos
- **Key Moments:** jump to a highlight from a timeline or list, with previous and next
- **Moment explorer** (`/moments`): search and filter highlights across videos
- **Collections** (`/collections`): hand-picked moments from several videos
- Shareable links that open a video at a moment (`?t=seconds`)

## Stack
Next.js (App Router), React, TypeScript, Tailwind CSS. No backend or API keys.

## Run locally
```bash
npm install
npm run dev
```
Open http://localhost:3000. Run `npm run lint` and `npm run build` before pushing.

## How it works
- `src/data/videos.ts` is the single source of truth for videos and moments.
- `src/data/moments.ts` derives a flat moment list, so video details aren't duplicated.
- `src/data/collections.ts` references moments by ID; an unknown ID fails the build.
- `src/app/watch/[id]` pre-renders one page per video.
- Selecting a moment reloads the YouTube embed at that timestamp.

## Notes
Videos belong to their creators and are embedded from YouTube. View counts are a snapshot from 29 December 2026. Built with AI assistance.
