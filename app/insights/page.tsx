import Link from 'next/link';
import { PageHero } from '@/components/shared/PageHero';
import { formatInsightDate, publishedInsights } from '@/lib/insights';

export default function InsightsPage() {
  return (
    <>
      <PageHero title="Insights" subtitle="Legal updates and general information" />
      <section className="section-pad">
        <div className="mx-auto max-w-4xl px-4 md:px-8">
          {publishedInsights.length === 0 ? (
            <p className="text-muted-foreground">Articles will appear here soon.</p>
          ) : (
            <div className="space-y-6">
              {publishedInsights.map((insight) => (
                <article key={insight.slug} className="border-b border-border/60 pb-6">
                  <p className="text-sm text-muted-foreground">
                                        {insight.category} &middot; {formatInsightDate(insight.date)}
                  </p>
                  <h2 className="mt-2 font-display text-2xl font-bold text-primary">
                    <Link
                      href={`/insights/${insight.slug}`}
                      className="transition-colors hover:text-accent"
                    >
                      {insight.title}
                    </Link>
                  </h2>
                  <p className="mt-2 text-muted-foreground">{insight.excerpt}</p>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
