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
    highlight: 'The same kickoff in Thunder Hall at noon and under the lights at 9 PM.',
    tagline: '7-on-7 robot football',
    pitch: 'Cross the defuse line before the ball explodes. Win every game in a Bolt Bowl Run, call plays against a Game Center friend or take your team through a 17-game season.',
    hook: 'Win every game in Bolt Bowl Run.',
    release: {
      version: '2.2',
      summary: 'Pick a team in the new Bolt Bowl Run and win every game to take the trophy. One loss ends the run. Follow your path on the bracket, share a picture of the trophy and earn four new Game Center achievements.',
    },
    platforms: 'iPhone, iPad and Mac',
    storeUrl: 'https://apps.apple.com/app/id6824889857',
    screens: [
      { file: 'final-22', title: 'Play for the trophy', description: 'Playoff games open with both teams’ colors. Reach the Bolt Bowl final, where the winner takes the trophy.', alt: 'San Francisco 404ers against the Bit Buckets in the Bolt Bowl, with a Winner Takes the Trophy banner over the field' },
      { file: 'bracket-22', title: 'Follow the bracket', description: 'See who you play next and how the other games ended. Your run is saved after every game.', alt: 'Bolt Bowl Run screen with three rounds won, the final matchup and the playoff bracket' },
      { file: 'trophy-22', title: 'Win it all', description: 'Finish your run without a loss to lift the trophy. Tap Share to send a picture of your win.', alt: 'Bolt Bowl Champions screen with a gold trophy and a 27 to 14 win for the San Francisco 404ers' },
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
    hook: 'Apple Pay purchases can add themselves.',
    pitch: 'Budget by month or payday, check what’s left after bills, see daily spending on a calendar and decide where last month’s leftover money goes. Share a family budget through iCloud.',
    release: {
      version: '1.6',
      summary: 'On iPhone, purchases can add themselves when you tap to pay in a store. Do sums right in the keypad, log a repeat purchase with a swipe and see which places cost you the most. Accounts now show the balance after every entry.',
    },
    platforms: 'iPhone, iPad, Mac and Apple Watch',
    storeUrl: 'https://apps.apple.com/us/app/nickel-dime-budget-planner/id6837355273',
    screens: [
      { file: 'payday-15', title: 'Budget by payday', description: 'Start a new budget each payday. See your income, everyday amounts and bills, and what you haven’t planned yet.', alt: 'Payday budget for December 11 to 24 with $160.53 left and a paycheck plan showing $1,860.38 not planned yet' },
      { file: 'income-15', title: 'See what’s coming in', description: 'Coming Income in Wealth lists your next paychecks and their total. Open Cash Flow Forecast to look up to three months ahead.', alt: 'Insights screen with three upcoming paychecks and $6,300.00 expected through January 22' },
      { file: 'calendar-15', title: 'See spending by day', description: 'Open Calendar in Activity to see daily spending and income. Tap a date to see the entries behind the total.', alt: 'December Activity calendar with daily amounts and December 22 selected' },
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
