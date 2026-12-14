'use client';

import { useState } from 'react';
import { PageHero } from '@/components/shared/PageHero';
import { AssociateCard } from '@/components/shared/AssociateCard';
import { StaggerGroup, FadeIn } from '@/components/shared/Animations';
import { associates } from '@/lib/data';
import { SectionLabel } from '@/components/shared/SectionLabel';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export default function AttorneysPage() {
  const [search, setSearch] = useState('');
  const normalizedSearch = search.trim().toLowerCase();
  const filteredAssociates = associates.filter((associate) =>
    [associate.name, associate.title, associate.bio].some((value) =>
      value.toLowerCase().includes(normalizedSearch)
    )
  );

  return (
    <>
      <PageHero
        title="Our Attorneys"
        subtitle="A team of experienced and energetic legal professionals dedicated to providing high-quality, multi-faceted legal services."
      />

      <section className="section-pad">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <FadeIn className="mx-auto max-w-2xl text-center">
            <SectionLabel number="01" label="THE TEAM" />
            <h2 className="font-display text-3xl font-bold text-primary md:text-4xl">
              Meet Our Legal Team
            </h2>
            <p className="mt-3 text-muted-foreground">
              Our attorneys bring decades of combined experience across civil, criminal,
              corporate, and commercial practice areas, with appearances before the
              Supreme Court, High Courts, and various tribunals.
            </p>
          </FadeIn>

          <div className="mx-auto mt-10 max-w-xl">
            <Label htmlFor="attorney-search">Search attorneys</Label>
            <Input
              id="attorney-search"
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              className="mt-2"
            />
            <p aria-live="polite" className="mt-2 text-sm text-muted-foreground">
              {filteredAssociates.length} of {associates.length} attorneys
            </p>
          </div>

          {filteredAssociates.length > 0 ? (
            <StaggerGroup className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredAssociates.map((associate) => (
                <AssociateCard key={associate.name} associate={associate} />
              ))}
            </StaggerGroup>
          ) : (
            <div className="mt-12 text-center">
              <p className="text-muted-foreground">No attorneys match your search</p>
              <Button
                type="button"
                variant="outline"
                className="mt-4"
                onClick={() => setSearch('')}
              >
                Clear search
              </Button>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
