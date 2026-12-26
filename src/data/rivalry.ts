export type Episode = {
  number: number;
  title: string;
  date: string;
  /** Image name in src/assets/rivalry/, without the extension. */
  thumbnail: string;
  /** The episode's post. Use a profile link until the post is up. */
  link: string;
};

/**
 * Newest first. Each Sunday: copy the top entry, paste it above itself and
 * change the five values. Only list episodes that have posted.
 */
export const episodes: Episode[] = [
  {
    number: 1,
    title: 'The football robot tried hockey…',
    date: 'Dec 27, 2026',
    thumbnail: 'ep-1',
    link: 'https://www.instagram.com/tuckerfam5/',
  },
];

/** Where episodes post. A channel with an empty url stays hidden. */
export const channels = [
  { name: 'Instagram', url: 'https://www.instagram.com/tuckerfam5/' },
  { name: 'TikTok', url: '' },
  { name: 'Facebook', url: '' },
  { name: 'Threads', url: 'https://www.threads.com/@tuckerfam5' },
  { name: 'X', url: 'https://x.com/tuckerfam_5' },
].filter((c) => c.url);
