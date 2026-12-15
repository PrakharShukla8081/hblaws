import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Accreditations — Memberships and Appointments',
  description:
    'Bar association memberships, registrations and appointments held by attorneys of H&B Legal and Consultant.',
  alternates: { canonical: '/accreditations' },
};

export default function AccreditationsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
