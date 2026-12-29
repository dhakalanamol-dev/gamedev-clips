# GameDEV Clips

A curated gaming video hub where players discover gameplay by game and jump straight to the best moments. Built for DWIT Gaming Club.

**Live:** https://gamedev-clips.vercel.app

## Features
- Featured community pick and a responsive video grid
- Search by title or creator, combined with game filters
- Watch pages with related videos
- **Key Moments:** jump to a highlight from a timeline or list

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
- `src/app/watch/[id]` pre-renders one page per video.
- Selecting a moment reloads the YouTube embed at that timestamp.

## Notes
Videos belong to their creators and are embedded from YouTube. View counts are a snapshot from 29 December 2026. Built with AI assistance.
