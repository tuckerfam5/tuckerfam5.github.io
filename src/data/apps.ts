export type App = {
  slug: 'bolt-bowl' | 'bolt-slapshot' | 'nickel-dime';
  name: string;
  highlight?: string;
  tagline: string;
  pitch: string;
  platforms: string;
  /** App Store link. Leave empty until the app is live. */
  storeUrl: string;
  /** Real screenshots go in public/<slug>/screens/ and are listed here. */
  screens: { file: string; title: string; description: string; alt: string }[];
  theme: {
    /** Tile and hero background */
    bg: string;
    /** Accent used for links and glow */
    accent: string;
    /** Accent used on light backgrounds */
    accentLight: string;
    shade: string;
  };
  facts: string[];
};

export const apps: App[] = [
  {
    slug: 'bolt-bowl',
    name: 'Bolt Bowl',
    highlight: 'A deep pass finds a receiver who runs into the end zone for a touchdown.',
    tagline: '7-on-7 robot football',
    pitch: 'Call the play, beat the defense, run a 17-game season and win the Bolt Bowl.',
    platforms: 'iPhone, iPad and Mac',
    storeUrl: 'https://apps.apple.com/app/id6824889857',
    screens: [
      { file: '4-play-select', title: 'Call the play', description: 'Choose a run, a pass or an option. Flip the play to attack the other side.', alt: 'Four running plays diagrammed on first and goal' },
      { file: '3-in-play', title: 'Beat the defense', description: 'Read the defense, snap the ball and find a lane through the robots.', alt: 'Two robot teams lined up for the Slipstream Sweep' },
      { file: '1-title', title: 'Take on a season', description: 'Lead your team through 17 games and chase the Bolt Bowl. Pick up your season on another device with iCloud saves.', alt: 'Bolt Bowl title screen with robot team emblems' },
    ],
    theme: {
      bg: 'radial-gradient(90% 90% at 85% 15%, #3b3110 0%, transparent 60%), #0b1020',
      accent: '#f5c542',
      accentLight: '#9a6b00',
      shade: '#251806',
    },
    facts: ['No ads', 'No tracking', 'iCloud saves', 'Game Center'],
  },
  {
    slug: 'bolt-slapshot',
    name: 'Bolt Slapshot',
    highlight: 'A shot beats the goalie, followed by a close-up replay.',
    tagline: '3-on-3 robot hockey',
    pitch: 'Pass to charge the puck, rip one-timers, and land hits that shatter the glass.',
    platforms: 'iPhone, iPad and Mac',
    storeUrl: 'https://apps.apple.com/us/app/bolt-slapshot-robot-hockey/id6831363629',
    screens: [
      { file: '01-big-hit-glass', title: 'Shatter the glass', description: 'Time a big check along the boards and send glass flying across the ice.', alt: 'Two robots collide at the boards, breaking the glass' },
      { file: '03-goal', title: 'Light the lamp', description: 'Charge the puck with a pass and fire a one-timer past the goalie.', alt: 'Goal celebration at the Montreal net' },
      { file: '06-title', title: 'Chase the Bolt Cup', description: 'Try a quick game, sharpen your skills in practice or lead your team through the playoffs.', alt: 'Quick Game, Season and Practice on the main menu' },
    ],
    theme: {
      bg: 'radial-gradient(90% 80% at 80% 100%, #16506e 0%, transparent 70%), #08162a',
      accent: '#35d6ff',
      accentLight: '#0a6f8f',
      shade: '#041d37',
    },
    facts: ['No ads', 'No tracking', 'Works offline', 'Game controllers'],
  },
  {
    slug: 'nickel-dime',
    name: 'Nickel & Dime',
    tagline: 'A private family budget planner',
    pitch: 'Plan your month, snap receipts and share a budget with family. Your data stays in your own iCloud.',
    platforms: 'iPhone, iPad, Mac and Apple Watch',
    storeUrl: 'https://apps.apple.com/us/app/nickel-dime-budget-planner/id6837355273',
    screens: [
      { file: '01-home', title: 'See what’s left', description: 'Check what you can still spend this month, with accounts and budgets in one place.', alt: 'Household overview with $555.42 left to spend' },
      { file: '05-insights', title: 'Spot spending changes', description: 'Compare this month with last month and see where your money goes by category.', alt: 'Insights showing savings and a spending breakdown' },
      { file: '03-budget', title: 'Plan together', description: 'Set amounts for groceries, dining out and bills. Share the budget with family through iCloud.', alt: 'Monthly budget with spending progress by category' },
    ],
    theme: {
      bg: 'radial-gradient(90% 90% at 85% 10%, #2f8a5f 0%, transparent 65%), #0f3a26',
      accent: '#5fd49c',
      accentLight: '#1f7a4d',
      shade: '#002b20',
    },
    facts: ['No ads', 'No sign-in', 'On-device AI', 'Shared budgets'],
  },
];

export const bySlug = (slug: App['slug']) => apps.find((a) => a.slug === slug)!;

export const contactEmail = 'boltbowl.support@gmail.com';
