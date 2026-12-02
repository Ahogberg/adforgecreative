// Client guides that Afterword hosts at /g/{slug}: a branded landing page with a
// gated download. No client account access is needed: leads are emailed to the
// client, and the visitor receives the guide by email.

export type HostedGuide = {
  slug: string;
  /** preview: built before the client said yes. Not indexed, labelled as a preview,
   *  and leads go to Afterword instead of the client. live: the client's own page. */
  status: 'preview' | 'live';
  /** Date the page went live for the client (YYYY-MM-DD). Reports go out every 30 days from here. */
  liveSince?: string;
  client: {
    name: string;
    website: string;
    /** Where new leads are sent. In preview this must be an Afterword address. */
    leadRecipient: string;
    bookingUrl: string;
    bookingLabel: string;
  };
  theme: {
    accent: string;
    accentInk: string;
    dark: string;
    paper: string;
  };
  guide: {
    eyebrow: string;
    title: string;
    subtitle: string;
    expert: string;
    expertRole: string;
    source: string;
    pages: number;
    pdfFile: string;
    downloadName: string;
    cover: string;
    previews: { src: string; caption: string }[];
    learn: string[];
    quote: { text: string; by: string };
    audience: string;
  };
  /** Episodes from the client's archive to suggest as the next guide, in the 30-day report. */
  nextEpisodes: { title: string; why: string }[];
};

const willow: HostedGuide = {
  slug: 'willow',
  status: 'preview',
  client: {
    name: 'Willow Virtual CFO',
    website: 'https://willowcfo.com/',
    leadRecipient: 'hello@afterwordmonthly.com',
    bookingUrl: 'https://willowcfo.com/',
    bookingLabel: 'Book a strategy call with Willow',
  },
  theme: {
    accent: '#E6A78E',
    accentInk: '#2B2421',
    dark: '#2B2421',
    paper: '#FBF6F2',
  },
  guide: {
    eyebrow: 'Free field guide',
    title: 'Expansion is a strategy, not a reward',
    subtitle:
      'The scorecard to use before you sign the lease or hire the team: demand, cash and capacity.',
    expert: 'Katina Peters',
    expertRole: 'Partner, Willow Virtual CFO',
    source: 'From episode 179 of Cultivating Business Growth',
    pages: 10,
    pdfFile: 'willow.pdf',
    downloadName: 'Willow-Expansion-Scorecard.pdf',
    cover: '/g/willow/cover.png',
    previews: [
      { src: '/g/willow/page-scorecard.png', caption: 'The three-part scorecard' },
      { src: '/g/willow/page-cash.png', caption: 'The plan you can survive' },
      { src: '/g/willow/page-checklist.png', caption: 'Your six-step checklist' },
    ],
    learn: [
      'Where expansions usually go wrong: fixed costs, systems and upfront cash.',
      'How to test whether demand is real and repeatable, or a temporary bubble.',
      'Why to plan for a ramp twice as slow as you expect, and what that means for the lease.',
      'How to tell if the business can run without you being everywhere.',
      'What to fix first when the honest answer is not yet.',
    ],
    quote: {
      text: 'Adding a location is often treated like a milestone, but it’s one of the fastest ways to break a healthy business.',
      by: 'Katina Peters, Willow Virtual CFO',
    },
    audience: 'For owners of growing service businesses weighing a second location.',
  },
  nextEpisodes: [
    { title: '#181: How to Fire a Client: The Math and Mess Behind Client Profitability', why: 'Puts numbers on a gut-feel decision, which makes for a memorable guide.' },
    { title: '#183: Improving Profitability: How to Improve Profit Margins without Working More', why: 'A clear argument that margin beats volume, with levers owners can apply.' },
    { title: '#169: How to Do a Business Health Check', why: 'Already a checklist; turns naturally into a self-assessment.' },
  ],
};

export const hostedGuides: Record<string, HostedGuide> = { willow };

export function getHostedGuide(slug: string): HostedGuide | undefined {
  return Object.hasOwn(hostedGuides, slug) ? hostedGuides[slug] : undefined;
}
