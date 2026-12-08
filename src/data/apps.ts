export type App = {
  slug: 'bolt-bowl' | 'bolt-slapshot' | 'nickel-dime';
  name: string;
  short: string;
  tagline: string;
  pitch: string;
  platforms: string;
  /** App Store link. Leave empty until the app is live. */
  storeUrl: string;
  /** Real screenshots go in public/<slug>/screens/ and are listed here. */
  screens: string[];
  theme: {
    /** Tile and hero background */
    bg: string;
    /** Accent used for links and glow */
    accent: string;
    /** Accent used on light backgrounds */
    accentLight: string;
    /** Text color on the tile */
    ink: 'light' | 'dark';
    glow: string;
  };
  facts: string[];
};

export const apps: App[] = [
  {
    slug: 'bolt-bowl',
    name: 'Bolt Bowl',
    short: 'BOLT BOWL',
    tagline: '7-on-7 robot football',
    pitch: 'Call the play, beat the defense, run a 17-game season and win the Bolt Bowl.',
    platforms: 'iPhone, iPad and Mac',
    storeUrl: 'https://apps.apple.com/app/id6824889857',
    screens: ['/bolt-bowl/screens/3-in-play.webp', '/bolt-bowl/screens/1-title.webp', '/bolt-bowl/screens/4-play-select.webp'],
    theme: {
      bg: 'radial-gradient(90% 90% at 85% 15%, #3b3110 0%, transparent 60%), #0b1020',
      accent: '#f5c542',
      accentLight: '#9a6b00',
      ink: 'light',
      glow: 'rgba(245,197,66,.45)',
    },
    facts: ['No ads', 'No tracking', 'iCloud saves', 'Game Center'],
  },
  {
    slug: 'bolt-slapshot',
    name: 'Bolt Slapshot',
    short: 'BOLT SLAPSHOT',
    tagline: '3-on-3 robot arcade hockey',
    pitch: 'Pass to charge the puck, rip one-timers, and land hits that shatter the glass.',
    platforms: 'iPhone, iPad and Mac',
    storeUrl: 'https://apps.apple.com/us/app/bolt-slapshot-robot-hockey/id6831363629',
    screens: ['/bolt-slapshot/screens/01-big-hit-glass.webp', '/bolt-slapshot/screens/06-title.webp', '/bolt-slapshot/screens/03-goal.webp'],
    theme: {
      bg: 'radial-gradient(90% 80% at 80% 100%, #16506e 0%, transparent 70%), #08162a',
      accent: '#35d6ff',
      accentLight: '#0a6f8f',
      ink: 'light',
      glow: 'rgba(53,214,255,.45)',
    },
    facts: ['No ads', 'No tracking', 'Works offline', 'Game controllers'],
  },
  {
    slug: 'nickel-dime',
    name: 'Nickel & Dime',
    short: 'Nickel & Dime',
    tagline: 'A private budget planner',
    pitch: 'Plan your month, snap receipts and share a budget with family. Your data stays in your own iCloud.',
    platforms: 'iPhone, iPad, Mac and Apple Watch',
    storeUrl: 'https://apps.apple.com/us/app/nickel-dime-budget-planner/id6837355273',
    screens: ['/nickel-dime/screens/01-home.webp', '/nickel-dime/screens/05-insights.webp', '/nickel-dime/screens/03-budget.webp'],
    theme: {
      bg: 'radial-gradient(90% 90% at 85% 10%, #2f8a5f 0%, transparent 65%), #0f3a26',
      accent: '#5fd49c',
      accentLight: '#1f7a4d',
      ink: 'light',
      glow: 'rgba(95,212,156,.4)',
    },
    facts: ['No ads', 'No sign-in', 'On-device AI', 'Shared budgets'],
  },
];

export const bySlug = (slug: App['slug']) => apps.find((a) => a.slug === slug)!;

export const contactEmail = 'boltbowl.support@gmail.com';
