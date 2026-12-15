// DRAFT: every article must be written or approved by the firm before it is published
export type Insight = {
  slug: string;
  title: string;
  date: string /* YYYY-MM-DD */;
  category: string;
  excerpt: string;
  published: boolean;
  body: ({ type: 'h2' | 'p'; text: string } | { type: 'ul'; items: string[] })[];
};

export const insights: Insight[] = [
  // To publish an article after the firm has approved it: set its date and change published to true.
  {
    slug: 'advocate-on-record-supreme-court',
    title: 'What an Advocate-on-Record Does at the Supreme Court',
    date: '2026-12-15',
    category: 'Court Procedure',
    excerpt: 'Who can file a case in the Supreme Court of India, and how an Advocate-on-Record works with other advocates.',
    published: false,
    body: [
      { type: 'h2', text: 'Who is an Advocate-on-Record' },
      { type: 'p', text: 'An Advocate-on-Record (AOR) is an advocate registered with the Supreme Court of India under the Supreme Court Rules, 2013. Registration requires passing an examination conducted by the Court, along with other conditions in the Rules.' },
      { type: 'h2', text: 'What an AOR does' },
      { type: 'p', text: 'Cases and documents filed in the Supreme Court on behalf of a party are filed through an AOR. The AOR is responsible to the Court for those filings.' },
      { type: 'h2', text: 'Working with other advocates' },
      { type: 'p', text: 'Other advocates, including senior advocates, may argue a matter before the Court on the instructions of an AOR. A party may therefore have more than one advocate in the same case.' },
    ],
  },
  {
    slug: 'litigation-arbitration-mediation',
    title: 'Litigation, Arbitration and Mediation: How They Differ',
    date: '2026-12-15',
    category: 'Dispute Resolution',
    excerpt: 'Three ways of resolving a dispute, who decides the outcome in each, and where the rules come from.',
    published: false,
    body: [
      { type: 'h2', text: 'Litigation' },
      { type: 'p', text: 'In litigation, a judge decides the dispute in a court. The procedure is set by law, and a party may usually appeal to a higher court as the law allows.' },
      { type: 'h2', text: 'Arbitration' },
      { type: 'p', text: 'In arbitration, the parties agree to have the dispute decided by one or more arbitrators. The decision is called an award. In India, the main law is the Arbitration and Conciliation Act, 1996. A court can set aside an award only on limited grounds.' },
      { type: 'h2', text: 'Mediation' },
      { type: 'p', text: 'In mediation, a neutral person helps the parties reach their own settlement. The mediator does not impose a decision. The Mediation Act, 2023 deals with mediation in India.' },
    ],
  },
  {
    slug: 'preparing-for-first-meeting',
    title: 'Preparing for a First Meeting With an Advocate',
    date: '2026-12-15',
    category: 'General Information',
    excerpt: 'A short list of papers and details that help an advocate understand a matter.',
    published: false,
    body: [
      { type: 'p', text: 'An advocate can understand a matter more quickly when the main facts and papers are in order. The points below are general and may not all apply.' },
      { type: 'h2', text: 'Papers to keep ready' },
      { type: 'ul', items: ['Any notice, summons or court order received', 'Contracts, deeds or other signed documents', 'Relevant letters, emails and messages', 'Receipts and payment records', 'Papers from any earlier case on the same subject'] },
      { type: 'h2', text: 'Details to note down' },
      { type: 'ul', items: ['The main events in order of date', 'Names of the people or organisations involved', 'Any date by which a reply or appearance is due'] },
    ],
  },
];

export const publishedInsights = insights
  .filter((insight) => insight.published)
  .sort((a, b) => b.date.localeCompare(a.date));

export function formatInsightDate(date: string): string {
  return new Intl.DateTimeFormat('en-IN', {
    dateStyle: 'long',
    timeZone: 'UTC',
  }).format(new Date(date));
}
