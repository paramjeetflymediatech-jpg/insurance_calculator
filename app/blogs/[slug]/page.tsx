import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ContentPageFrame } from '../../../src/components/ContentPageFrame';
import { BlogArticleView } from '../../../src/components/BlogArticleView';
import { getCanonicalUrl, getSiteContent, metadataImages } from '../../../src/lib/siteContent';

interface BlogArticleProps {
  params: Promise<{ slug: string }>;
}

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }: BlogArticleProps): Promise<Metadata> {
  const { slug } = await params;
  const content = await getSiteContent();
  const post = content.blogPosts.find((item) => item.slug === slug && item.published);
  if (!post) return { title: 'Article not found | Insure Horizons' };
  const title = post.seoTitle || post.title;
  const description = post.seoDescription || post.excerpt;
  const canonical = getCanonicalUrl(content.siteUrl, `/blogs/${post.slug}`);
  const images = metadataImages(content.siteUrl, post.ogImage || content.blogSeo.ogImage);
  return {
    title,
    description,
    alternates: canonical ? { canonical } : undefined,
    openGraph: { type: 'article', title, description, url: canonical, images, publishedTime: post.publishedAt },
    twitter: { card: 'summary_large_image', title, description, images }
  };
}

export default async function BlogArticlePage({ params }: BlogArticleProps) {
  const { slug } = await params;
  const content = await getSiteContent();
  const post = content.blogPosts.find((item) => item.slug === slug && item.published);
  if (!post) notFound();

  const otherPosts = content.blogPosts.filter((item) => item.slug !== slug && item.published);
  const canonical = getCanonicalUrl(content.siteUrl, `/blogs/${post.slug}`);
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    datePublished: post.publishedAt,
    author: { '@type': 'Organization', name: 'Insure Horizons' },
    publisher: { '@type': 'Organization', name: 'Insure Horizons' },
    mainEntityOfPage: canonical
  };

  return (
    <ContentPageFrame>
      <BlogArticleView post={post} otherPosts={otherPosts} siteUrl={content.siteUrl} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replaceAll('<', '\\u003c') }} />
    </ContentPageFrame>
  );
}
