export type App = {
  slug: 'bolt-bowl' | 'bolt-slapshot' | 'nickel-dime';
  name: string;
  highlight?: string;
  tagline: string;
  pitch: string;
  release: { version: string; summary: string };
  screenPreview?: string;
  hook: string;
  /** Homepage section: heading and the text under it */
  home: { headline: string; blurb: string };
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
    highlight: 'The same kickoff in Thunder Hall at noon and under the lights at 9 PM.',
    tagline: '7-on-7 robot football',
    pitch: 'Cross the defuse line before the ball explodes. Call plays against a Game Center friend or take your team through a 17-game season.',
    hook: 'Play under the lights in Thunder Hall.',
    home: {
      headline: 'Cross the line before the ball explodes.',
      blurb: 'Call plays against a Game Center friend or take your team through a 17-game season.',
    },
    release: {
      version: '2.1',
      summary: 'Thunder Hall goes from Skylight to Electric Night, then turns gold for the Bolt Bowl final. Spot one-wheeled runners, find your first target on each play card and watch the ball’s bright heat belt.',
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
    home: {
      headline: 'Charge the puck. Shatter the glass.',
      blurb: 'Play 3-on-3 or 5-on-5 in Quick Game, then chase the Bolt Cup through an 84-game season.',
    },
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
    hook: 'See what you spent each day.',
    home: {
      headline: 'Real-life budgets.',
      blurb: 'Check what’s left after bills, see daily spending on a calendar and decide where last month’s leftover money goes. Share a family budget through iCloud.',
    },
    pitch: 'Check what’s left after bills, see daily spending on a calendar and decide where last month’s leftover money goes. Share a family budget through iCloud.',
    release: {
      version: '1.4',
      summary: 'Tap a day in Activity to review or add entries. Carry money forward, move it to another budget or put it toward a savings goal. Turn on budget alerts in Settings to get a heads-up at 80% and again if you go over.',
    },
    platforms: 'iPhone, iPad, Mac and Apple Watch',
    storeUrl: 'https://apps.apple.com/us/app/nickel-dime-budget-planner/id6837355273',
    screens: [
      { file: 'calendar-14', title: 'See spending by day', description: 'Open Calendar in Activity to see daily spending and income. Tap a date to see the entries behind the total.', alt: 'December Activity calendar with daily amounts and December 20 selected' },
      { file: 'leftovers-14', title: 'Plan what rolls over', description: 'Keep leftover grocery money for next month or put it toward an emergency fund. For savings, make the transfer at your bank too.', alt: 'November leftovers with groceries rolling over, dining money saved and transport money moved to utilities' },
      { file: 'home-14', title: 'See what’s left', description: 'Check your daily allowance after setting aside money for budgeted bills you haven’t paid yet.', alt: 'Household budget with $448.67 left in December and $37.39 per day' },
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
