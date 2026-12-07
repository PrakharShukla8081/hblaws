import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description:
    'How H&B Legal and Consultant collects, uses and protects personal information submitted through its website.',
  alternates: { canonical: '/privacy-policy' },
};

export default function PrivacyPolicyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
