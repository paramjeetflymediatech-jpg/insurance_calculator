import type { Metadata } from 'next';
import { AboutPage } from '../../src/components/AboutPage';
import { ContentPageFrame } from '../../src/components/ContentPageFrame';
import { getCanonicalUrl, getSiteContent, metadataImages } from '../../src/lib/siteContent';

export const dynamic = 'force-dynamic';

export async function generateMetadata(): Promise<Metadata> {
  const content = await getSiteContent();
  const seo = content.aboutSeo;
  const title = seo?.title || 'About Us | Insure Horizons Independent Canadian Insurance Brokerage';
  const description = seo?.description || 'Learn about Insure Horizons, our mission, independent brokerage advantage, and certified Canadian insurance advisors serving Alberta, Ontario, and British Columbia.';
  const canonical = getCanonicalUrl(content.siteUrl, seo?.canonicalPath || '/about');
  const images = metadataImages(content.siteUrl, seo?.ogImage || '');
  return {
    title,
    description,
    alternates: canonical ? { canonical } : undefined,
    openGraph: { type: 'website', title: seo?.ogTitle || title, description: seo?.ogDescription || description, url: canonical, images },
    twitter: { card: 'summary_large_image', title: seo?.ogTitle || title, description: seo?.ogDescription || description, images }
  };
}

export default function AboutRoute() {
  return (
    <ContentPageFrame>
      <AboutPage />
    </ContentPageFrame>
  );
}
