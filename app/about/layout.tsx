import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About \u2014 Full-Service Boutique Law Firm',
  description:
    'H&B Legal and Consultant is a full-service boutique law firm with offices in Delhi, Noida and Mumbai. The firm appears before District Courts, Tribunals, High Courts and the Supreme Court of India.',
  alternates: { canonical: '/about' },
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}