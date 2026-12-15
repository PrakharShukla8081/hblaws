'use client';

import { PageHero } from '@/components/shared/PageHero';
import { AccreditationBadge } from '@/components/shared/AccreditationBadge';
import { StaggerGroup, FadeIn } from '@/components/shared/Animations';
import { accreditations } from '@/lib/data';
import { Award, ShieldCheck } from 'lucide-react';
import { SectionLabel } from '@/components/shared/SectionLabel';

export default function AccreditationsPage() {
  return (
    <>
      <PageHero
        title="Accreditations"
        subtitle="Memberships, registrations and appointments held by our attorneys."
      />

      <section className="section-pad">
        <div className="mx-auto max-w-5xl px-4 md:px-8">
          <FadeIn className="mx-auto max-w-3xl text-center">
            <SectionLabel number="01" label="MEMBERSHIPS" />
            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center border border-border bg-muted">
              <Award className="h-8 w-8 text-accent" />
            </div>
            <h2 className="font-display text-3xl font-bold text-primary md:text-4xl">
              Memberships and Appointments
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground md:text-lg">
              Attorneys of the firm hold the following bar association memberships,
              registrations and appointments.
            </p>
          </FadeIn>

          <StaggerGroup className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {accreditations.map((accreditation) => (
              <AccreditationBadge
                key={accreditation.label}
                accreditation={accreditation}
              />
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* Professional conduct */}
      <section className="bg-primary py-16 text-primary-foreground dark:bg-background md:py-20">
        <div className="mx-auto max-w-4xl px-4 text-center md:px-8">
          <FadeIn>
            <ShieldCheck className="mx-auto h-12 w-12 text-accent" />
            <h3 className="mt-4 font-display text-2xl font-bold md:text-3xl">
              Professional Conduct
            </h3>
            <p className="mt-3 text-primary-foreground/75">
              Advocates of the firm are bound by the Advocates Act, 1961 and the Bar Council
              of India Rules on professional conduct and etiquette.
            </p>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
