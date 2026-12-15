import Link from 'next/link';
import { PageHero } from '@/components/shared/PageHero';
import { Button } from '@/components/ui/button';

export default function NotFound() {
  return (
    <>
      <PageHero
        title="Page not found"
        subtitle="The requested page is unavailable."
      />
      <section className="section-pad">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <p className="text-base text-muted-foreground">
            We could not find the page you requested. Check the address or use one of the links below.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button asChild>
              <Link href="/">Go to Home</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/contact">Contact Us</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
