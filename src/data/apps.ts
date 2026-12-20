export type App = {
  slug: 'bolt-bowl' | 'bolt-slapshot' | 'nickel-dime';
  name: string;
  highlight?: string;
  tagline: string;
  pitch: string;
  release: { version: string; summary: string };
  screenPreview?: string;
  hook: string;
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
    pitch: 'Cross the defuse line before the ball explodes. Call plays against a Game Center friend or take your team through a 17-game season.',
    hook: 'Play a friend online. Two devices, one field.',
    screenPreview: '2.1',
    release: {
      version: '2.0',
      summary: 'Invite a Game Center friend for a live game. Each of you calls plays and runs the defense. Every robot starts at level 3, so the win comes down to your calls.',
    },
    platforms: 'iPhone, iPad and Mac',
    storeUrl: 'https://apps.apple.com/app/id6824889857',
    screens: [
      { file: 'stadium', title: 'Read the defense', description: 'It’s first and goal. Snap the ball and find an open receiver before the defense closes in.', alt: 'San Francisco lined up near the goal line under the stadium lights' },
      { file: 'friend', title: 'Play a friend', description: 'Pick your team and colors. The host chooses the game length. When both players tap Ready, it’s kickoff time.', alt: 'Online waiting room with team colors, game length and a Ready button' },
      { file: 'playbook', title: 'Call the play', description: 'Choose a route, then flip the play to attack the other side. Use Practice to run it again against the same defense.', alt: 'Four passing plays with receiver routes on first and goal' },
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
    highlight: 'Two goals, a glass-shattering check and a replay from above the net.',
    tagline: 'Arcade robot hockey',
    pitch: 'Charge the puck with a pass, shatter the glass with a hit and chase the Bolt Cup through an 84-game season.',
    hook: 'Try 5-on-5 in Quick Game.',
    release: {
      version: '1.4',
      summary: 'Choose 3-on-3 or 5-on-5 in Quick Game. Season stays 3-on-3. Listen for five team goal horns, try left-handed touch controls and check the box score after the final buzzer.',
    },
    platforms: 'iPhone, iPad and Mac',
    storeUrl: 'https://apps.apple.com/us/app/bolt-slapshot-robot-hockey/id6831363629',
    screens: [
      { file: 'celebration', title: 'Light the lamp', description: 'Fire a one-timer past the goalie. Watch the scorer celebrate in front of a crowd of robot fans.', alt: 'Boston number 27 celebrates a goal in front of cheering robot fans' },
      { file: 'faceoff', title: 'Win the faceoff', description: 'Watch the puck drop at center ice. Get it to a teammate to charge up your next shot.', alt: 'Two teams face off at center ice with the score tied at zero' },
      { file: 'trails', title: 'Leave a trail', description: 'Complete small goals to unlock Pulse, Aurora and Inferno puck trails. Pick your favorite in Settings.', alt: 'Pulse selected in the puck trail list, with Aurora and Inferno still locked' },
    ],
    theme: {
      bg: 'radial-gradient(90% 80% at 80% 100%, #16506e 0%, transparent 70%), #08162a',
      accent: '#35d6ff',
      accentLight: '#0a6f8f',
      shade: '#041d37',
    },
    facts: ['No ads', 'No tracking', 'Works offline', 'iCloud saves', 'Game controllers'],
  },
  {
    slug: 'nickel-dime',
    name: 'Nickel & Dime',
    tagline: 'Private family budgeting',
    hook: 'Split one receipt across several categories.',
    pitch: 'Plan your month, split purchases across categories and share a family budget through iCloud. See what you can spend after upcoming bills.',
    release: {
      version: '1.3',
      summary: 'Split purchases, set payee rules and edit several entries at once. Daily allowance now sets aside unpaid budgeted bills. Export PDF reports and category summaries from Wealth.',
    },
    platforms: 'iPhone, iPad, Mac and Apple Watch',
    storeUrl: 'https://apps.apple.com/us/app/nickel-dime-budget-planner/id6837355273',
    screens: [
      { file: 'home-wealth', title: 'See what’s left', description: 'Check your daily allowance after setting aside money for budgeted bills you haven’t paid yet.', alt: 'Household budget with $804.52 left this month and a daily allowance' },
      { file: 'insights-wealth', title: 'Review spending', description: 'Open Wealth and choose Insights to compare spending or export monthly, quarterly, year-to-date and full-year reports.', alt: 'Wealth tab showing savings rates and spending changes in Insights' },
      { file: 'split-details', title: 'Split a purchase', description: 'Put groceries, a game and lunch from one receipt into separate categories. Each part counts toward its own budget.', alt: 'An $86.12 purchase split across Groceries, Fun and Dining Out' },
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
