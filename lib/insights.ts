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
  {
    slug: 'sample-article',
    title: 'SAMPLE (do not publish): Article placeholder',
    date: '2026-01-01',
    category: 'Sample',
    excerpt: 'Placeholder excerpt for an unpublished sample article.',
    published: false,
    body: [
      { type: 'h2', text: 'Placeholder heading' },
      { type: 'p', text: 'Placeholder text for an unpublished sample article.' },
    ],
  },
];

export const publishedInsights = insights
  .filter((insight) => insight.published)
  .sort((a, b) => b.date.localeCompare(a.date));
