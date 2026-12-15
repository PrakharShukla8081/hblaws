import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact — Get in Touch',
  description:
    'Contact H&B Legal and Consultant. Offices in Delhi, Noida, and Mumbai. Telephone, email and enquiry form.',
  alternates: { canonical: '/contact' },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
