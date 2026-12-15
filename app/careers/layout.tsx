import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Careers',
  description: 'Information about career applications at H&B Legal and Consultant.',
  alternates: { canonical: '/careers' },
};

export default function CareersLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
