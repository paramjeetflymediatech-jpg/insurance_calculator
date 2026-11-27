import type { MetadataRoute } from 'next';
import { getSiteContent } from '../src/lib/siteContent';

export const dynamic = 'force-dynamic';

export default async function robots(): Promise<MetadataRoute.Robots> {
  const content = await getSiteContent();
  return {
    rules: { userAgent: '*', allow: '/', disallow: '/admin/' },
    sitemap: new URL('/sitemap.xml', content.siteUrl).toString()
  };
}
