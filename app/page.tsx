import type { Metadata } from 'next';
import App from '../src/App';
import { getCanonicalUrl, getSiteContent, metadataImages } from '../src/lib/siteContent';

export const dynamic = 'force-dynamic';

export async function generateMetadata(): Promise<Metadata> {
  const content = await getSiteContent();
  const seo = content.homeSeo;
  const canonical = getCanonicalUrl(content.siteUrl, seo.canonicalPath);
  const title = seo.title || 'Insurance for Every Chapter | Insure Horizons';
  const description = seo.description || '';
  const images = metadataImages(content.siteUrl, seo.ogImage);
  return {
    title,
    description,
    alternates: canonical ? { canonical } : undefined,
    openGraph: { type: 'website', title: seo.ogTitle || title, description: seo.ogDescription || description, url: canonical, images },
    twitter: { card: 'summary_large_image', title: seo.ogTitle || title, description: seo.ogDescription || description, images }
  };
}

export default async function HomePage() {
  const content = await getSiteContent();
  return <App key="home" initialSiteContent={content} />;
}
