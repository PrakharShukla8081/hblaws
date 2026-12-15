import './globals.css';
import type { Metadata } from 'next';
import localFont from 'next/font/local';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { StickyContactBar } from '@/components/layout/StickyContactBar';
import { CookieBanner } from '@/components/layout/CookieBanner';
import { DisclaimerModal } from '@/components/layout/DisclaimerModal';
import { MotionProvider } from '@/components/shared/MotionProvider';
import { PageTransition } from '@/components/shared/PageTransition';
import { SmoothScrollProvider } from '@/components/shared/SmoothScrollProvider';
import { ScrollProgress } from '@/components/shared/ScrollProgress';
import { JsonLd } from '@/components/shared/JsonLd';
import { Toaster } from '@/components/ui/toaster';
import { organizationSchema } from '@/lib/schema';
import { allowIndexing, bingVerification, googleVerification, siteName, siteUrl } from '@/lib/site';

const inter = localFont({
  src: './fonts/inter-latin-wght-normal.woff2',
  variable: '--font-body',
  weight: '100 900',
  display: 'swap',
});
const sora = localFont({
  src: './fonts/sora-latin-wght-normal.woff2',
  variable: '--font-display',
  weight: '100 800',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  alternates: { canonical: '/' },
  title: {
    default: 'H&B Legal and Consultant — Litigation and Advisory Counsel',
    template: '%s | H&B Legal and Consultant',
  },
  description:
    'H&B Legal and Consultant is a full-service boutique law firm with offices in Delhi, Noida and Mumbai. The firm appears before District Courts, Tribunals, High Courts and the Supreme Court of India.',
  keywords: [
    'law firm India',
    'Supreme Court lawyer',
    'criminal litigation',
    'corporate law',
    'arbitration India',
    'H&B Legal',
  ],
  openGraph: {
    title: 'H&B Legal and Consultant — Litigation and Advisory Counsel',
    description:
      'A full-service boutique law firm with representation before District Courts, Tribunals, High Courts, and the Supreme Court of India.',
    type: 'website',
    locale: 'en_IN',
    siteName,
    url: siteUrl,
  },
  twitter: { card: 'summary_large_image' },
    robots: allowIndexing ? undefined : { index: false, follow: false },
  ...(googleVerification || bingVerification
    ? {
        verification: {
          google: googleVerification,
          other: bingVerification ? { 'msvalidate.01': bingVerification } : undefined,
        },
      }
    : {}),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      data-palette="navy"
      className={`${inter.variable} ${sora.variable}`}
    >
      <body className="font-body antialiased pb-14 md:pb-0">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-accent-foreground"
        >
          Skip to main content
        </a>
        <JsonLd data={organizationSchema()} />
        <MotionProvider>
          <SmoothScrollProvider>
              <ScrollProgress />
            <Header />
            <main id="main-content" tabIndex={-1} className="outline-none">
              <PageTransition>{children}</PageTransition>
            </main>
            <Footer />
            <StickyContactBar />
            <CookieBanner />
            <DisclaimerModal />
            <Toaster />
          </SmoothScrollProvider>
        </MotionProvider>
      </body>
    </html>
  );
}
