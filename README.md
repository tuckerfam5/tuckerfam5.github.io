# tuckerfam5.github.io

Home page, privacy policies and support pages for my apps, built with [Astro](https://astro.build) and Tailwind CSS and deployed to GitHub Pages by `.github/workflows/deploy.yml`.

- Bolt Bowl: https://tuckerfam5.github.io/bolt-bowl/
- Bolt Slapshot: https://tuckerfam5.github.io/bolt-slapshot/
- Nickel & Dime: https://tuckerfam5.github.io/nickel-dime/

## Editing

- App names, colors, App Store links and screenshots: `src/data/apps.ts`
- Privacy and support text: `src/pages/<app>/index.astro`
- Screenshots: put PNGs in `public/<app>/screens/` and list them in `screens` in `src/data/apps.ts`

## Running locally

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # writes the site to dist/
```

## One-time setup

In the repository's Settings → Pages, set **Source** to **GitHub Actions**. Until then GitHub keeps serving the old HTML files in the repository root, which are kept for that reason.
