# tuckerfam5.github.io

Home page, privacy policies and support pages for my apps, built with [Astro](https://astro.build) and Tailwind CSS and deployed to GitHub Pages by `.github/workflows/deploy.yml`.

- Bolt Bowl: https://tuckerfam5.github.io/bolt-bowl/
- Bolt Slapshot: https://tuckerfam5.github.io/bolt-slapshot/
- Nickel & Dime: https://tuckerfam5.github.io/nickel-dime/

## Editing

- App names, colors, App Store links and screenshots: `src/data/apps.ts`
- Privacy and support text: `src/pages/<app>/index.astro`
- Screenshots: add portrait WebP images in `public/<app>/screens/`. List each in `screens` in `src/data/apps.ts` with a file name (without extension), title, description and alt text.
- Cover art: `public/stadium{,-sm}.webp` (2:1) and `public/<app>/poster{,-sm}.webp` (4:3). The artwork is promotional illustration. Gallery images show the actual apps. The first three also fan out over each app's homepage card, with the first in front.
- Game highlights: a silent portrait H.264 clip at `public/<app>/highlight.mp4` with the `highlight` description in `src/data/apps.ts`. The homepage plays the clips in app order on request.
- The Rivalry episodes: `src/data/rivalry.ts`. Each Sunday, add the poster and the video to `src/assets/rivalry/` (`rivalry-ep2.jpg` and `rivalry-ep2.mp4`), then copy the top entry, paste it above itself and change its number, poster, video, title and date. The newest episode gets the large player, and with two or more episodes a list appears for picking one. Without a video file, the poster links to Instagram. Export videos as H.264 MP4 with fast start, under 100 MB (GitHub's limit); 720×1280 is plenty.

## Running locally

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # writes the site to dist/
```

## One-time setup

In the repository's Settings → Pages, set **Source** to **GitHub Actions**. Until then GitHub keeps serving the old HTML files in the repository root, which are kept for that reason.
