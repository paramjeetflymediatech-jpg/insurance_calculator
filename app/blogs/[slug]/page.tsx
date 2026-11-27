import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, CalendarDays } from 'lucide-react';
import { ContentPageFrame } from '../../../src/components/ContentPageFrame';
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
    <ContentPageFrame><main className="content-page-shell article-page-shell">
      <article className="blog-article">
        <Link className="article-back-link" href="/blogs"><ArrowLeft className="w-4 h-4" /> All guides</Link>
        <div className="article-category">{post.category}</div>
        <h1>{post.title}</h1>
        <p className="article-excerpt">{post.excerpt}</p>
        <div className="article-byline"><span>Insure Horizons</span><span>·</span><span><CalendarDays className="w-4 h-4" /><time dateTime={post.publishedAt}>{new Date(`${post.publishedAt}T12:00:00`).toLocaleDateString('en-CA', { year: 'numeric', month: 'long', day: 'numeric' })}</time></span></div>
        <div className="article-body">{post.body.split(/\n\s*\n/).filter(Boolean).map((paragraph, index) => <p key={index}>{paragraph}</p>)}</div>
        <aside className="article-contact-cta"><strong>Want help with your options?</strong><p>Talk with an Insure Horizons advisor about your situation and next steps.</p><Link href="/#contact">Contact our team <ArrowLeft className="w-4 h-4" /></Link></aside>
      </article>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replaceAll('<', '\\u003c') }} />
    </main></ContentPageFrame>
  );
}
