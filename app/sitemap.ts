import type { MetadataRoute } from 'next';
import { siteUrl } from '@/lib/site';
import { associates, practiceAreas, services } from '@/lib/data';

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    '',
    '/about',
    '/practice-areas',
    '/sectors',
    '/attorneys',
    '/accreditations',
    '/contact',
    '/disclaimer',
    '/privacy-policy',
  ];

  return [
    ...pages.map((path) => ({
      url: `${siteUrl}${path}`,
      priority: path === '' ? 1 : 0.7,
    })),
    ...services.map((s) => ({ url: `${siteUrl}/sectors/${s.slug}`, priority: 0.6 })),
    ...practiceAreas.map((area) => ({ url: `${siteUrl}/practice-areas/${area.slug}`, priority: 0.6 })),
    ...associates.map((a) => ({ url: `${siteUrl}/attorneys/${a.slug}`, priority: 0.6 })),
  ];
}
