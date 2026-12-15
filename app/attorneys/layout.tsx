import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Our Attorneys — Legal Team',
  description:
    'Partners and associates of H&B Legal and Consultant, with their qualifications, positions and areas of practice.',
  alternates: { canonical: '/attorneys' },
};

export default function AttorneysLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
