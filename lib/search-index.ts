import { associates, navLinks, practiceAreas, services } from '@/lib/data';

export type SearchItem = {
  label: string;
  group: string;
  href: string;
  keywords: string[];
};

const additionalPages = [
  { href: '/accreditations', label: 'Accreditations' },
  { href: '/disclaimer', label: 'Disclaimer' },
  { href: '/privacy-policy', label: 'Privacy Policy' },
];

export const searchIndex: SearchItem[] = [
  ...navLinks.map((page) => ({
    label: page.label,
    group: 'Pages',
    href: page.href,
    keywords: [page.href],
  })),
  ...additionalPages.map((page) => ({
    label: page.label,
    group: 'Pages',
    href: page.href,
    keywords: [page.href],
  })),
  ...associates.map((attorney) => ({
    label: attorney.name,
    group: 'Attorneys',
    href: `/attorneys/${attorney.slug}`,
    keywords: [attorney.title, attorney.slug],
  })),
  ...services.map((sector) => ({
    label: sector.title,
    group: 'Sectors',
    href: `/sectors/${sector.slug}`,
    keywords: [sector.slug],
  })),
  ...practiceAreas.map((practiceArea) => ({
    label: practiceArea.title,
    group: 'Practice Areas',
    href: `/practice-areas/${practiceArea.slug}`,
    keywords: [practiceArea.slug],
  })),
];
