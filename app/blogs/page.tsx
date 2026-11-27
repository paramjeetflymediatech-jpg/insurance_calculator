import type { Metadata } from 'next';
import { BlogArchive } from '../../src/components/BlogArchive';
import { ContentPageFrame } from '../../src/components/ContentPageFrame';
import { getCanonicalUrl, getSiteContent, metadataImages } from '../../src/lib/siteContent';

export const dynamic = 'force-dynamic';

export async function generateMetadata(): Promise<Metadata> {
  const content = await getSiteContent();
  const seo = content.blogSeo;
  const title = seo.title || 'Insurance Blogs and Guides | Insure Horizons';
  const description = seo.description || '';
  const canonical = getCanonicalUrl(content.siteUrl, seo.canonicalPath || '/blogs');
  const images = metadataImages(content.siteUrl, seo.ogImage);
  return {
    title,
    description,
    alternates: canonical ? { canonical } : undefined,
    openGraph: { type: 'website', title: seo.ogTitle || title, description: seo.ogDescription || description, url: canonical, images },
    twitter: { card: 'summary_large_image', title: seo.ogTitle || title, description: seo.ogDescription || description, images }
  };
}

export default async function BlogIndexPage() {
  const content = await getSiteContent();
  return (
    <ContentPageFrame><BlogArchive heading={content.blogHeading} intro={content.blogIntro} posts={content.blogPosts} siteUrl={content.siteUrl} /></ContentPageFrame>
  );
}
