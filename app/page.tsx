'use client';

import Link from 'next/link';
import { useRef } from 'react';
import {
  ArrowRight,
  Phone,
  Mail,
  Briefcase,
  ShieldAlert,
  Handshake,
} from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

import { AssociateCard } from '@/components/shared/AssociateCard';
import { ServiceCard } from '@/components/shared/ServiceCard';
import { ContactForm } from '@/components/shared/ContactForm';

import {
  FadeIn,
  StaggerGroup,
  StaggerItem,
} from '@/components/shared/Animations';

import {
  associates,
  practiceAreas,
  services,
  stats,
  whySelectUs,
  contactEmail,
} from '@/lib/data';

import { publishedInsights } from '@/lib/insights';
import { SectionLabel } from '@/components/shared/SectionLabel';
import { AnimatedCounter } from '@/components/shared/AnimatedCounter';

import { useGSAP } from '@gsap/react';
import { gsap } from '@/lib/gsap';

import { SplitHeading } from '@/components/shared/SplitHeading';
import { ImageReveal } from '@/components/shared/ImageReveal';
import { MagneticButton } from '@/components/shared/MagneticButton';

const iconMap: Record<
  string,
  React.ComponentType<{ className?: string }>
> = {
  Briefcase,
  ShieldAlert,
  Handshake,
};

export default function Home() {
  const heroRef = useRef<HTMLElement>(null);
  const heroImageRef = useRef<HTMLImageElement>(null);

  useGSAP(
    () => {
      const media = gsap.matchMedia();

      media.add(
        '(prefers-reduced-motion: reduce)',
        () => {
          gsap.set(heroImageRef.current, {
            yPercent: 0,
          });
        }
      );

      media.add(
        'not all and (prefers-reduced-motion: reduce)',
        () => {
          gsap.to(heroImageRef.current, {
            yPercent: 16,
            ease: 'none',

            scrollTrigger: {
              trigger: heroRef.current,
              start: 'top top',
              end: 'bottom top',
              scrub: true,
            },
          });
        }
      );

      return () => media.revert();
    },
    {
      scope: heroRef,
    }
  );

  return (
    <>
      {/* ===== HERO ===== */}

      <section
        ref={heroRef}
        className="relative flex min-h-[100svh] items-center overflow-hidden bg-primary text-primary-foreground dark:bg-background"
      >
        <img
          ref={heroImageRef}
          src="/images/hero.jpg"
          alt="H&B Legal and Consultant"
          className="absolute inset-0 h-full w-full object-cover object-[68%_center] opacity-80 md:object-center"
        /> 

        <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/70 to-primary/10 dark:from-background dark:via-background/70 dark:to-background/10" />

        <div className="relative mx-auto w-full max-w-7xl px-4 pb-16 pt-32 md:px-8">
          <div className="max-w-3xl">

            <FadeIn
              delay={0.05}
              className="mb-6 text-xs font-bold uppercase tracking-[0.14em] text-accent"
            >
              H&B Legal and Consultant
            </FadeIn>

            <SplitHeading
              highlight="Counsel"
              className="font-display text-3xl font-bold leading-[1.08] text-balance sm:text-4xl md:text-6xl lg:text-[clamp(2.5rem,5vw,4rem)]"
            >
              Litigation and Advisory Counsel
            </SplitHeading>

            <FadeIn
              delay={0.25}
              className="mt-6 max-w-2xl text-base leading-relaxed text-primary-foreground/75 sm:text-lg md:text-xl"
            >
              A full-service boutique law firm with offices in Delhi, Noida and
              Mumbai, appearing before District Courts, Tribunals, High Courts and
              the Supreme Court of India.
            </FadeIn>

            <FadeIn
              delay={0.35}
              className="mt-8 flex flex-col gap-3 sm:flex-row"
            >
              <MagneticButton
                asChild
                size="lg"
                className="w-full bg-accent text-accent-foreground hover:bg-accent/90 sm:w-auto"
              >
                <Link href="/practice-areas">
                  Explore Our Practice
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </MagneticButton>

              <Button
                asChild
                size="lg"
                variant="outline"
                className="w-full border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground sm:w-auto"
              >
                <Link href="/attorneys">
                  Our Attorneys
                </Link>
              </Button>

              <Button
                asChild
                size="lg"
                variant="link"
                className="w-full text-primary-foreground hover:text-accent sm:w-auto"
              >
                <Link href="/contact">
                  Contact the Firm
                </Link>
              </Button>
            </FadeIn>

          </div>
        </div>

        {/* Scroll Indicator */}

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
          <div className="flex h-10 w-6 items-start justify-center rounded-full border border-primary-foreground/30 p-1.5">
            <div className="h-1.5 w-1 animate-bounce rounded-full bg-accent" />
          </div>
        </div>
      </section>

      {/* ===== FIRM FACTS ===== */}

      <section className="border-b border-primary-foreground/20 bg-primary text-primary-foreground">
        <div className="mx-auto max-w-7xl px-4 md:px-8">

          <StaggerGroup className="grid grid-cols-3 divide-x divide-primary-foreground/20">

            {stats.slice(0, 3).map((stat) => (
              <StaggerItem
                key={stat.label}
                className="px-2 py-8 text-center md:px-4 md:py-10"
              >
                <p className="font-display text-2xl font-bold text-accent sm:text-3xl md:text-4xl">
                  <AnimatedCounter
                    value={parseInt(stat.value, 10)}
                    suffix={stat.value.replace(/[0-9]/g, '')}
                  />
                </p>

                <p className="mt-1 text-xs uppercase tracking-wider text-primary-foreground/70 md:text-sm">
                  {stat.label}
                </p>
              </StaggerItem>
            ))}

          </StaggerGroup>

        </div>
      </section>

      {/* ===== OUR PRACTICE ===== */}

      <section className="section-pad">
        <div className="mx-auto max-w-7xl px-4 md:px-8">

          <FadeIn className="mx-auto max-w-2xl text-center">
            <SectionLabel number="01" label="OUR PRACTICE" />

            <h2 className="font-display text-3xl font-bold text-primary md:text-4xl">
              Areas of Practice
            </h2>

            <p className="mt-3 text-muted-foreground">
              The firm handles matters before District Courts, Judicial and
              Quasi-Judicial Forums, Tribunals, Commissions, High Courts and the
              Supreme Court of India.
            </p>
          </FadeIn>

          <StaggerGroup className="mt-12 grid gap-6 md:grid-cols-3">

            {whySelectUs.map((item) => {
              const Icon =
                iconMap[item.icon] ?? Briefcase;

              return (
                <StaggerItem key={item.title}>

                  <Card className="group h-full border-border transition-colors hover:border-primary">

                    <CardHeader>

                      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                        <Icon className="h-7 w-7" />
                      </div>

                      <CardTitle className="font-display text-lg text-primary">
                        {item.title}
                      </CardTitle>

                    </CardHeader>

                    <CardContent>
                      <p className="text-sm leading-relaxed text-muted-foreground">
                        {item.description}
                      </p>
                    </CardContent>

                  </Card>

                </StaggerItem>
              );
            })}

          </StaggerGroup>

          <FadeIn className="mt-12 border-t border-border pt-10">
            <ul className="grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
              {practiceAreas.map((area) => (
                <li key={area.slug} className="border-b border-border">
                  <Link
                    href={`/practice-areas/${area.slug}`}
                    className="group flex min-h-12 items-center justify-between gap-4 py-3 text-sm font-medium text-primary transition-colors hover:text-accent-ink md:text-base"
                  >
                    {area.title}
                    <ArrowRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1" />
                  </Link>
                </li>
              ))}
            </ul>
          </FadeIn>

        </div>
      </section>

      {/* ===== SECTORS ===== */}

      <section className="section-pad bg-secondary/50">
        <div className="mx-auto max-w-7xl px-4 md:px-8">

          <FadeIn className="flex flex-col items-center justify-between gap-4 md:flex-row md:items-end">

            <div className="max-w-2xl">

              <SectionLabel
                number="02"
                label="SECTORS"
              />

              <h2 className="font-display text-3xl font-bold text-primary md:text-4xl">
                Our Sectors
              </h2>

              <p className="mt-3 text-muted-foreground">
                Industries in which the firm advises and represents clients.
              </p>

            </div>

            <Button
              asChild
              variant="outline"
              className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
            >
              <Link href="/sectors">
                View All Sectors
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>

          </FadeIn>

          <StaggerGroup className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

            {services.slice(0, 6).map((service) => (
              <ServiceCard
                key={service.slug}
                service={service}
                href={`/sectors/${service.slug}`}
              />
            ))}

          </StaggerGroup>

        </div>
      </section>

      {/* ===== TEAM ===== */}

      <section className="section-pad">
        <div className="mx-auto max-w-7xl px-4 md:px-8">

          <FadeIn className="flex flex-col items-center justify-between gap-4 md:flex-row md:items-end">

            <div className="max-w-2xl">

              <SectionLabel
                number="03"
                label="THE TEAM"
              />

              <h2 className="font-display text-3xl font-bold text-primary md:text-4xl">
                Our Attorneys
              </h2>

            </div>

            <Button
              asChild
              variant="outline"
              className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
            >
              <Link href="/attorneys">
                View All Attorneys
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>

          </FadeIn>

          <StaggerGroup className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

            {associates.slice(0, 4).map((associate) => (
              <AssociateCard key={associate.slug} associate={associate} />
            ))}

          </StaggerGroup>

        </div>
      </section>

      {/* ===== EDITORIAL IMAGES ===== */}

      <section className="section-pad border-t border-border">

        <div className="mx-auto max-w-7xl px-4 md:px-8">

          <SectionLabel
            number="04"
            label="THE PRACTICE"
          />

          <div className="grid items-end gap-8 md:grid-cols-[1.35fr_0.8fr]">

            <figure>

              <ImageReveal className="rounded-xl">

                <img
                  src="/images/home-1.jpg"
                  alt="Illustration of a colonnade"
                  loading="lazy"
                  className="aspect-[4/3] w-full rounded-xl object-cover shadow-sm"
                />

              </ImageReveal>

              <figcaption className="mt-3 text-xs font-bold uppercase tracking-[0.14em] text-primary">
                Courts · Tribunals
              </figcaption>

            </figure>

            <figure className="md:mb-12">

              <ImageReveal className="rounded-xl">

                <img
                  src="/images/home-2.jpg"
                  alt="Illustration of law books, papers and a pen"
                  loading="lazy"
                  className="aspect-[4/3] w-full rounded-xl object-cover shadow-sm"
                />

              </ImageReveal>

              <figcaption className="mt-3 text-xs font-bold uppercase tracking-[0.14em] text-primary">
                Research · Drafting
              </figcaption>

            </figure>

          </div>

        </div>
      </section>

      {/* ===== INSIGHTS (shown only when an article is published) ===== */}

      {publishedInsights.length > 0 && (
        <section className="section-pad bg-secondary/50">
          <div className="mx-auto max-w-7xl px-4 md:px-8">

            <FadeIn className="flex flex-col items-center justify-between gap-4 md:flex-row md:items-end">

              <div className="max-w-2xl">
                <SectionLabel number="05" label="INSIGHTS" />
                <h2 className="font-display text-3xl font-bold text-primary md:text-4xl">
                  Legal Insights
                </h2>
              </div>

              <Button
                asChild
                variant="outline"
                className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
              >
                <Link href="/insights">
                  View All Insights
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>

            </FadeIn>

            <StaggerGroup className="mt-12 grid gap-6 md:grid-cols-3">
              {publishedInsights.slice(0, 3).map((insight) => (
                <StaggerItem key={insight.slug}>
                  <Link href={`/insights/${insight.slug}`} className="block h-full">
                    <Card className="h-full border-border p-6 transition-colors hover:border-primary">
                      <p className="text-xs font-bold uppercase tracking-[0.14em] text-accent-ink">
                        {insight.category}
                      </p>
                      <h3 className="mt-3 font-display text-lg font-bold text-primary">
                        {insight.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                        {insight.excerpt}
                      </p>
                    </Card>
                  </Link>
                </StaggerItem>
              ))}
            </StaggerGroup>

          </div>
        </section>
      )}

      {/* ===== CONTACT ===== */}

      <section className="relative overflow-hidden bg-primary py-20 text-primary-foreground dark:bg-background md:py-28">

        <div className="relative mx-auto max-w-7xl px-4 md:px-8">

          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">

            {/* LEFT */}

            <FadeIn>

              <SectionLabel
                number="06"
                label="CONTACT"
                tone="dark"
              />

              <h2 className="font-display text-3xl font-bold text-balance md:text-4xl">
                Contact the Firm
              </h2>

              <p className="mt-4 text-lg text-primary-foreground/75">
                To request an appointment or make an enquiry, use the form, call or
                write to us by email.
              </p>

              <div className="mt-8 space-y-4">

                <a
                  href="tel:+919555549457"
                  className="flex items-center gap-3 text-primary-foreground transition-colors hover:text-accent"
                >

                  <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-primary-foreground/20 bg-primary-foreground/10">
                    <Phone className="h-5 w-5 text-accent" />
                  </span>

                  <span className="text-lg">
                    +91 9555549457
                  </span>

                </a>

                <a
                  href={`mailto:${contactEmail}`}
                  className="flex items-center gap-3 text-primary-foreground transition-colors hover:text-accent"
                >

                  <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-primary-foreground/20 bg-primary-foreground/10">
                    <Mail className="h-5 w-5 text-accent" />
                  </span>

                  <span className="text-lg">
                    {contactEmail}
                  </span>

                </a>

              </div>

            </FadeIn>

            {/* RIGHT */}

            <FadeIn delay={0.2}>

              <div className="rounded-2xl bg-background p-6 text-foreground shadow-xl md:p-8">
                <ContactForm />
              </div>

            </FadeIn>

          </div>

        </div>

      </section>

    </>
  );
}