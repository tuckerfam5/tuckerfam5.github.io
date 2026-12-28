export type Episode = {
  number: number;
  /** Files in src/assets/rivalry/, without the extension: a .jpg, .png or .webp and an .mp4. */
  poster: string;
  video: string;
  title: string;
  date: string;
};

/**
 * Newest first. Each Sunday: add the poster and video files, copy the top
 * entry, paste it above itself and change the five values. Only list episodes
 * that have posted.
 */
export const episodes: Episode[] = [
  {
    number: 1,
    poster: 'rivalry-ep1',
    video: 'rivalry-ep1',
    title: 'The football robot tried hockey…',
    date: 'Dec 27, 2026',
  },
];

/** Where episodes post. A channel with an empty url stays hidden. */
export const channels = [
  { name: 'Instagram', url: 'https://www.instagram.com/tuckerfam5/' },
  { name: 'TikTok', url: 'https://www.tiktok.com/@b0ltsports' },
  { name: 'Facebook', url: 'https://www.facebook.com/marc.tucker.315/' },
  { name: 'Threads', url: 'https://www.threads.com/@tuckerfam5' },
  { name: 'X', url: 'https://x.com/tuckerfam_5' },
].filter((c) => c.url);
