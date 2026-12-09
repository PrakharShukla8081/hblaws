import './globals.css';
import type { Metadata } from 'next';
import localFont from 'next/font/local';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { StickyContactBar } from '@/components/layout/StickyContactBar';
import { CookieBanner } from '@/components/layout/CookieBanner';
import { DisclaimerModal } from '@/components/layout/DisclaimerModal';
import { ThemeProvider } from '@/components/shared/ThemeProvider';
import { ThemeSwitcher } from '@/components/shared/ThemeSwitcher';
import { MotionProvider } from '@/components/shared/MotionProvider';
import { PageTransition } from '@/components/shared/PageTransition';
import { SmoothScrollProvider } from '@/components/shared/SmoothScrollProvider';
import { ScrollProgress } from '@/components/shared/ScrollProgress';
import { JsonLd } from '@/components/shared/JsonLd';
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
    default: 'H&B Legal and Consultant — Attorneys Fighting For Your Justice',
    template: '%s | H&B Legal and Consultant',
  },
  description:
    'A full-service boutique law firm helping clients nationwide secure relief from wrongful denials, with representation before District Courts, Tribunals, High Courts, and the Supreme Court of India.',
  keywords: [
    'law firm India',
    'Supreme Court lawyer',
    'criminal litigation',
    'corporate law',
    'arbitration India',
    'H&B Legal',
  ],
  openGraph: {
    title: 'H&B Legal and Consultant — Attorneys Fighting For Your Justice',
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
      suppressHydrationWarning
      className={`${inter.variable} ${sora.variable}`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(function(){try{var value=localStorage.getItem('hb-theme')||'sage:light';var parts=value.split(':');var palette=['navy','sage','mono','maroon'].indexOf(parts[0])>-1?parts[0]:'sage';var mode=parts[1]==='dark'?'dark':'light';var root=document.documentElement;root.dataset.palette=palette;root.classList.toggle('dark',palette!=='sage'&&mode==='dark')}catch(error){document.documentElement.dataset.palette='sage';document.documentElement.classList.remove('dark')}})()",
          }}
        />
      </head>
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
            <ThemeProvider>
              <ScrollProgress />
            <Header />
            <main id="main-content" tabIndex={-1} className="outline-none">
              <PageTransition>{children}</PageTransition>
            </main>
            <Footer />
            <StickyContactBar />
            <ThemeSwitcher />
            <CookieBanner />
            <DisclaimerModal />
            </ThemeProvider>
          </SmoothScrollProvider>
        </MotionProvider>
      </body>
    </html>
  );
}
