import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { PageHero } from '@/components/shared/PageHero';
import { Breadcrumbs } from '@/components/shared/Breadcrumbs';
import { FadeIn, StaggerGroup } from '@/components/shared/Animations';
import { SectionLabel } from '@/components/shared/SectionLabel';
import { JsonLd } from '@/components/shared/JsonLd';
import { breadcrumbSchema } from '@/lib/schema';
import { siteName } from '@/lib/site';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { practiceAreas } from '@/lib/data';
import { practiceDetails } from '@/lib/practice-details';

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return practiceAreas.map((area) => ({ slug: area.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const area = practiceAreas.find((item) => item.slug === slug);
  const details = practiceDetails[slug];
  if (!area || !details) notFound();

  return {
    title: `${area.title} \u2014 Practice Areas | ${siteName}`,
    description: details.summary,
    alternates: { canonical: `/practice-areas/${slug}` },
  };
}

export default async function PracticeAreaPage({ params }: Props) {
  const { slug } = await params;
  const area = practiceAreas.find((item) => item.slug === slug);
  const details = practiceDetails[slug];
  if (!area || !details) notFound();

  const others = practiceAreas.filter((item) => item.slug !== area.slug).slice(0, 6);

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Practice Areas', path: '/practice-areas' },
          { name: area.title, path: `/practice-areas/${area.slug}` },
        ])}
      />
      <PageHero title={area.title} subtitle="Practice Areas" />

      <section className="section-pad">
        <div className="mx-auto max-w-4xl px-4 md:px-8">
          <div className="mb-4">
            <Breadcrumbs
              items={[
                { label: 'Home', href: '/' },
                { label: 'Practice Areas', href: '/practice-areas' },
                { label: area.title },
              ]}
            />
          </div>
          <Link
            href="/practice-areas"
            className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-primary hover:text-accent"
          >
            <ArrowLeft className="h-4 w-4" />
            All Practice Areas
          </Link>

          <FadeIn>
            <SectionLabel number="01" label="OVERVIEW" />
            <h2 className="font-display text-3xl font-bold text-primary md:text-4xl">
              {area.title}
            </h2>
            <p className="mt-6 text-base leading-relaxed text-muted-foreground md:text-lg">
              {details.summary}
            </p>

            <h3 className="mt-10 font-display text-xl font-bold text-primary">
              Matters This Area Can Include
            </h3>
            <ul className="mt-4 grid gap-x-8 sm:grid-cols-2">
              {details.matters.map((matter) => (
                <li
                  key={matter}
                  className="flex items-start gap-3 border-b border-border py-3 text-sm text-foreground md:text-base"
                >
                  <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  {matter}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-muted-foreground">
              This is general information and not legal advice.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button
                asChild
                className="bg-primary text-primary-foreground hover:bg-primary/90"
              >
                <Link href="/contact">Contact the Firm</Link>
              </Button>
              <Button asChild variant="outline" className="border-primary text-primary">
                <Link href="/attorneys">Our Attorneys</Link>
              </Button>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="bg-secondary/50 section-pad">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <FadeIn className="mx-auto max-w-2xl text-center">
            <SectionLabel number="02" label="MORE PRACTICE AREAS" />
            <h2 className="font-display text-3xl font-bold text-primary md:text-4xl">
              Other Practice Areas
            </h2>
          </FadeIn>
          <StaggerGroup className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((other) => (
              <Link key={other.slug} href={`/practice-areas/${other.slug}`}>
                <Card className="h-full border-border bg-card p-6 transition-colors hover:border-primary">
                  <h3 className="font-display text-lg font-semibold text-primary">
                    {other.title}
                  </h3>
                </Card>
              </Link>
            ))}
          </StaggerGroup>
        </div>
      </section>
    </>
  );
}