import type { Metadata } from 'next';
import { ContactPage } from '../../src/components/ContactPage';
import { ContentPageFrame } from '../../src/components/ContentPageFrame';
import { getCanonicalUrl, getSiteContent, metadataImages } from '../../src/lib/siteContent';

export const dynamic = 'force-dynamic';

export async function generateMetadata(): Promise<Metadata> {
  const content = await getSiteContent();
  const seo = content.contactSeo;
  const title = seo.title || 'Contact Insure Horizons';
  const description = seo.description || 'Contact Insure Horizons to speak with an insurance advisor.';
  const canonical = getCanonicalUrl(content.siteUrl, seo.canonicalPath || '/contact');
  const images = metadataImages(content.siteUrl, seo.ogImage);
  return {
    title,
    description,
    alternates: canonical ? { canonical } : undefined,
    openGraph: { type: 'website', title: seo.ogTitle || title, description: seo.ogDescription || description, url: canonical, images },
    twitter: { card: 'summary_large_image', title: seo.ogTitle || title, description: seo.ogDescription || description, images }
  };
}

export default function ContactRoute() {
  return <ContentPageFrame><ContactPage /></ContentPageFrame>;
}
