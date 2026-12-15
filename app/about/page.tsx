'use client';

import { Building2, Target, Gavel, CheckCircle2, Scale } from 'lucide-react';
import { PageHero } from '@/components/shared/PageHero';
import { FadeIn } from '@/components/shared/Animations';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent } from '@/components/ui/card';
import { SectionLabel } from '@/components/shared/SectionLabel';

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="About"
        subtitle="A full-service boutique law firm with offices in Delhi, Noida and Mumbai."
      />

      {/* Firm narrative */}
      <section className="section-pad">
        <div className="mx-auto max-w-4xl px-4 md:px-8">
          <FadeIn>
            <SectionLabel number="01" label="THE FIRM" />
            <h2 className="font-display text-3xl font-bold text-primary md:text-4xl">
              About H&B Legal and Consultant
            </h2>
          </FadeIn>
          <FadeIn delay={0.1}>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-foreground/80">
              <p>
                H&B Legal and Consultant is a full-service boutique law firm with offices in
                Delhi, Noida and Mumbai. Its work covers litigation, dispute resolution and
                advisory matters across civil, criminal, corporate and commercial law.
              </p>
              <p>
                The firm aims to give clear, practical advice and to keep clients informed about
                their matters and about relevant legal developments.
              </p>
              <p>
                We handle matters before District Courts, Judicial and Quasi-Judicial
                Forums, Tribunals, Commissions, High Courts, and the Supreme Court of
                India.
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Tabs section */}
      <section className="bg-secondary/50 section-pad">
        <div className="mx-auto max-w-4xl px-4 md:px-8">
          <Tabs defaultValue="firm" className="w-full">
            <TabsList className="grid w-full grid-cols-3 h-auto">
              <TabsTrigger value="firm" className="h-full whitespace-normal px-2 py-3 text-xs leading-snug md:text-sm">
                <Building2 className="mr-1.5 hidden h-4 w-4 sm:block" />
                <span>The Firm</span>
              </TabsTrigger>
              <TabsTrigger value="approach" className="h-full whitespace-normal px-2 py-3 text-xs leading-snug md:text-sm">
                <Target className="mr-1.5 hidden h-4 w-4 sm:block" />
                <span>Approach & Goals</span>
              </TabsTrigger>
              <TabsTrigger value="litigation" className="h-full whitespace-normal px-2 py-3 text-xs leading-snug md:text-sm">
                <Gavel className="mr-1.5 hidden h-4 w-4 sm:block" />
                <span>Litigation & Dispute</span>
              </TabsTrigger>
            </TabsList>

            {/* The Firm */}
            <TabsContent value="firm" className="mt-8">
              <FadeIn>
                <Card className="border-border/60">
                  <CardContent className="p-5 md:p-8">
                    <h3 className="font-display text-2xl font-bold text-primary">
                      The Firm
                    </h3>
                    <div className="mt-4 space-y-3 text-sm leading-relaxed text-foreground/80 md:text-base">
                      <p>
                        H&B Legal and Consultant is a full-service boutique law firm.
                      </p>
                      <p>
                        The firm practises in civil, criminal, corporate and commercial law. We represent individuals, corporations, government bodies, and
                        non-profit organizations before courts and tribunals at every
                        level of the Indian judicial system.
                      </p>
                      <p>
                        We begin by understanding the facts and documents of a matter and the
                        client&apos;s objectives, and then advise on the options available in law.
                      </p>
                    </div>
                    <div className="mt-6 grid gap-3 sm:grid-cols-2">
                      {[
                        'Civil and commercial law',
                        'Criminal law',
                        'Corporate and regulatory law',
                        'Alternate dispute resolution',
                      ].map((item) => (
                        <div
                          key={item}
                          className="flex items-center gap-2 text-sm text-foreground/80"
                        >
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-accent" />
                          {item}
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </FadeIn>
            </TabsContent>

            {/* Approach & Goals */}
            <TabsContent value="approach" className="mt-8">
              <FadeIn>
                <Card className="border-border/60">
                  <CardContent className="p-5 md:p-8">
                    <h3 className="font-display text-2xl font-bold text-primary">
                      Approach & Goals
                    </h3>
                    <div className="mt-4 space-y-3 text-sm leading-relaxed text-foreground/80 md:text-base">
                      <p>
                        Our approach is rooted in a thorough understanding of each
                        client&apos;s business, industry, and specific legal challenge. We consider the legal position together with its commercial and practical
                        effect.
                      </p>
                      <p>
                        We keep clients informed at each stage of their matter and explain the steps,
                        documents and timelines involved.
                      </p>
                      <p>
                        Our goal is to assist clients in resolving disputes through the appropriate
                        forum, whether by negotiation, mediation, arbitration or litigation.
                      </p>
                    </div>
                    <div className="mt-6 grid gap-3 sm:grid-cols-2">
                      {[
                        'Review of facts and documents',
                        'Advice on legal options',
                        'Regular updates to clients',
                        'Choice of appropriate forum',
                      ].map((item) => (
                        <div
                          key={item}
                          className="flex items-center gap-2 text-sm text-foreground/80"
                        >
                          <Target className="h-4 w-4 shrink-0 text-accent" />
                          {item}
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </FadeIn>
            </TabsContent>

            {/* Litigation & Dispute */}
            <TabsContent value="litigation" className="mt-8">
              <FadeIn>
                <Card className="border-border/60">
                  <CardContent className="p-5 md:p-8">
                    <h3 className="font-display text-2xl font-bold text-primary">
                      Litigation & Dispute Resolution
                    </h3>
                    <div className="mt-4 space-y-3 text-sm leading-relaxed text-foreground/80 md:text-base">
                      <p>
                        We handle matters before District Courts, Judicial and
                        Quasi-Judicial Forums, Tribunals, Commissions, High Courts, and
                        the Supreme Court of India. Our litigation practice encompasses
                        civil, criminal, corporate, and commercial disputes.
                      </p>
                      <p>
                        The firm also advises on alternate dispute resolution, including arbitration,
                        mediation and conciliation, and on documentation intended to reduce the
                        risk of disputes.
                      </p>
                      <p>
                        Our advocates appear before the Supreme Court, the Delhi High Court, Allahabad High Court, and various specialized tribunals
                        including NCLT, NCLAT, DRT, and consumer forums.
                      </p>
                    </div>
                    <div className="mt-6 grid gap-3 sm:grid-cols-2">
                      {[
                        'Supreme Court of India',
                        'High Courts (Delhi, Allahabad, others)',
                        'NCLT & NCLAT',
                        'Debt Recovery Tribunals',
                        'Consumer Forums & Commissions',
                        'Arbitration & Mediation',
                      ].map((item) => (
                        <div
                          key={item}
                          className="flex items-center gap-2 text-sm text-foreground/80"
                        >
                          <Scale className="h-4 w-4 shrink-0 text-accent" />
                          {item}
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </FadeIn>
            </TabsContent>
          </Tabs>
        </div>
      </section>
    </>
  );
}
