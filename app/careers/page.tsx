// DRAFT: client must review and approve this text before launch
import { PageHero } from '@/components/shared/PageHero';
import { contactEmail } from '@/lib/data';

export default function CareersPage() {
  return (
    <>
      <PageHero title="Careers" subtitle="Join our team" />
      <section className="section-pad">
        <div className="mx-auto max-w-3xl px-4 md:px-8">
          <p className="text-muted-foreground">
            The firm welcomes applications from advocates and law graduates. Applications
            may be sent by email with a CV to{' '}
            <a href={`mailto:${contactEmail}`} className="font-medium text-primary underline">
              {contactEmail}
            </a>
            .
          </p>
          {/* TODO(client): list open roles, locations and how to apply */}
        </div>
      </section>
    </>
  );
}
