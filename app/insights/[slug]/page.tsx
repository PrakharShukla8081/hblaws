import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { JsonLd } from '@/components/shared/JsonLd';
import { PageHero } from '@/components/shared/PageHero';
import { articleSchema, breadcrumbSchema } from '@/lib/schema';
import { formatInsightDate, publishedInsights } from '@/lib/insights';
import { siteName } from '@/lib/site';

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return publishedInsights.map((insight) => ({ slug: insight.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const insight = publishedInsights.find((item) => item.slug === slug);
  if (!insight) return { title: `Insights | ${siteName}` };
  return {
    title: `${insight.title} \u2014 Insights | ${siteName}`,
    description: insight.excerpt,
    alternates: { canonical: `/insights/${insight.slug}` },
  };
}

export default async function InsightPage({ params }: Props) {
  const { slug } = await params;
  const insight = publishedInsights.find((item) => item.slug === slug);
  if (!insight) notFound();

  const path = `/insights/${insight.slug}`;

  return (
    <>
      <JsonLd
        data={articleSchema({
          title: insight.title,
          description: insight.excerpt,
          date: insight.date,
          category: insight.category,
          path,
        })}
      />
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Insights', path: '/insights' },
          { name: insight.title, path },
        ])}
      />
      <PageHero title={insight.title} subtitle={insight.category} />
      <article className="section-pad">
        <div className="mx-auto max-w-3xl space-y-6 px-4 md:px-8">
          <p className="text-sm text-muted-foreground">{formatInsightDate(insight.date)}</p>
          <p className="text-lg leading-relaxed text-muted-foreground">{insight.excerpt}</p>
          <div className="space-y-5 text-muted-foreground">
            {insight.body.map((block, index) => {
              if (block.type === 'ul') {
                return (
                  <ul key={index} className="list-disc space-y-2 pl-6">
                    {block.items.map((item, itemIndex) => (
                      <li key={itemIndex}>{item}</li>
                    ))}
                  </ul>
                );
              }
              if (block.type === 'h2') {
                return (
                  <h2 key={index} className="font-display text-2xl font-bold text-primary">
                    {block.text}
                  </h2>
                );
              }
              if (block.type === 'p') {
                return (
                  <p key={index} className="leading-relaxed">
                    {block.text}
                  </p>
                );
              }
              return <p key={index} className="leading-relaxed">{block.text}</p>;
            })}
          </div>
          <p className="border-t border-border/60 pt-5 text-sm text-muted-foreground">
            This article is general information and not legal advice.{' '}
            <Link href="/disclaimer" className="font-medium text-primary underline">
              Read our disclaimer
            </Link>
            .
          </p>
        </div>
      </article>
    </>
  );
}
