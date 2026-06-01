import { MetadataRoute } from 'next';
import { MOCK_CITIES } from '@/lib/api/cities';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://expat.mybahay.ph';
  const static_routes = ['', '/properties', '/cities', '/services', '/relocation', '/concierge', '/guides'];
  const city_routes = MOCK_CITIES.map((c) => `/cities/${c.slug}`);
  const guide_slugs = ['srrv-retirement-visa', 'best-cities-expats', 'renting-philippines-guide', 'banking-philippines', 'sim-card-philippines', 'healthcare-philippines'];

  return [
    ...static_routes.map((r) => ({ url: `${base}${r}`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: r === '' ? 1 : 0.8 })),
    ...city_routes.map((r) => ({ url: `${base}${r}`, lastModified: new Date(), changeFrequency: 'monthly' as const, priority: 0.7 })),
    ...guide_slugs.map((s) => ({ url: `${base}/guides/${s}`, lastModified: new Date(), changeFrequency: 'monthly' as const, priority: 0.6 })),
  ];
}
