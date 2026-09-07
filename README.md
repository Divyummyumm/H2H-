# Head2Head — Portfolio

The original dark, gradient/typography-driven visual system, with honest content:
gamer, sometimes streamer, occasional builder. No fake services, no fake bio.

## Stack
React + TypeScript + Vite, Tailwind CSS, Framer Motion, Lucide React.

## Run it locally
```bash
npm install
npm run dev
```

## Build for production
```bash
npm run build
```
Output goes to `dist/` — deploy to Vercel, Netlify, GitHub Pages, or any static host.

## Sections
- `src/sections/HeroSection.tsx` — "hi, i'm head2head" + magnetic portrait. Swap the portrait image for a real photo whenever you're ready.
- `src/sections/AboutSection.tsx` — personal statement (gaming/streaming/music/building), same decorative-corner-image layout as before.
- `src/sections/InterestsSection.tsx` — "What Keeps Me Busy" — same numbered-row visual as the old Services section, new honest content (Gaming/Streaming/Building Stuff/Music).
- `src/sections/ProjectsSection.tsx` + `ProjectCard.tsx` — "Stuff I've Made". Streamcraft (01) and Head2Head (02) now use real screenshots from `public/projects/`. Swap any of the six files there to update the images (same filenames, just replace the file).
- `src/sections/MusicSection.tsx` — "On Repeat", now a real, working embedded Spotify player, set to your playlist. Open `SPOTIFY_EMBED_SRC` at the top of the file if you want to swap it for a different playlist/track/album link later.
- `src/App.tsx` — the closing "Find Me Around" footer with YouTube + Discord.

## Where to drop real screenshots
`ProjectCard.tsx`'s `Tile` component currently renders a grid pattern + icon placeholder. Once you have real Streamcraft screenshots, replace that with an `<img>`.
