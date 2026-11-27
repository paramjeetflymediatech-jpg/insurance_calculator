'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, BookOpen, CalendarDays, Search } from 'lucide-react';
import type { BlogPost } from '../types/siteContent';

function publishedDate(value: string) {
  return new Date(`${value}T12:00:00`).toLocaleDateString('en-CA', { year: 'numeric', month: 'long', day: 'numeric' });
}

function readingMinutes(body: string) {
  return Math.max(2, Math.ceil(body.trim().split(/\s+/).length / 200));
}

export function BlogArchive({ heading, intro, posts, siteUrl }: { heading: string; intro: string; posts: BlogPost[]; siteUrl: string }) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All topics');
  const publishedPosts = useMemo(() => posts.filter((post) => post.published).sort((a, b) => b.publishedAt.localeCompare(a.publishedAt)), [posts]);
  const categories = useMemo(() => Array.from(new Set(publishedPosts.map((post) => post.category).filter(Boolean))).sort(), [publishedPosts]);
  const visiblePosts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return publishedPosts.filter((post) => {
      const matchesCategory = category === 'All topics' || post.category === category;
      const searchable = `${post.title} ${post.excerpt} ${post.category}`.toLowerCase();
      return matchesCategory && (!normalizedQuery || searchable.includes(normalizedQuery));
    });
  }, [category, publishedPosts, query]);
  const featured = visiblePosts[0];
  const remainingPosts = visiblePosts.slice(1);

  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    name: heading,
    description: intro,
    blogPost: publishedPosts.map((post) => ({
      '@type': 'BlogPosting',
      headline: post.title,
      description: post.excerpt,
      datePublished: post.publishedAt,
      url: new URL(`/blogs/${post.slug}`, siteUrl).toString()
    }))
  };

  return (
    <main className="blog-index-page">
      <section className="blog-index-hero">
        <div className="blog-index-hero-copy">
          <div className="section-eyebrow">The Insure Horizons journal</div>
          <h1>{heading}</h1>
          <p>{intro}</p>
          <div className="blog-index-proof"><span><BookOpen className="w-4 h-4" /> Practical, plain-language guides</span><span>Written for real decisions</span></div>
        </div>
        <div className="blog-hero-art" aria-hidden="true"><div className="blog-hero-sun" /><div className="blog-hero-horizon" /><span>INSURE<br />WITH CLARITY</span><BookOpen className="blog-hero-book" /></div>
      </section>

      <section className="blog-index-content" aria-label="Browse insurance guides">
        <div className="blog-browser-toolbar">
          <div><span className="section-eyebrow">Explore our guides</span><p>{visiblePosts.length} {visiblePosts.length === 1 ? 'article' : 'articles'}</p></div>
          <div className="blog-browser-controls">
            <label className="blog-search"><Search className="w-4 h-4" /><span className="sr-only">Search articles</span><input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search topics or keywords" /></label>
            <label className="blog-category-select"><span className="sr-only">Filter by topic</span><select value={category} onChange={(event) => setCategory(event.target.value)}><option>All topics</option>{categories.map((item) => <option key={item}>{item}</option>)}</select></label>
          </div>
        </div>

        {featured ? <>
          <article className="featured-blog-card">
            <div className="featured-blog-visual"><span>FEATURED GUIDE</span><div className="featured-blog-visual-sun" /><div className="featured-blog-visual-line line-a" /><div className="featured-blog-visual-line line-b" /><div className="featured-blog-visual-line line-c" /><BookOpen className="featured-blog-book" /></div>
            <div className="featured-blog-copy"><div className="blog-card-topline"><span>{featured.category}</span><span><CalendarDays className="w-3.5 h-3.5" /> <time dateTime={featured.publishedAt}>{publishedDate(featured.publishedAt)}</time></span></div><h2><Link href={`/blogs/${featured.slug}`}>{featured.title}</Link></h2><p>{featured.excerpt}</p><div className="featured-blog-meta">{readingMinutes(featured.body)} min read</div><Link className="blog-read-link" href={`/blogs/${featured.slug}`}>Read the featured guide <ArrowRight className="w-4 h-4" /></Link></div>
          </article>
          {remainingPosts.length > 0 && <div className="blog-index-list-heading"><h2>More useful reads</h2><span>Browse by topic or search the guides</span></div>}
          <div className="blog-card-grid blog-index-card-grid">
            {remainingPosts.map((post) => <article className="blog-card" key={post.id}>
              <div className="blog-card-topline"><span>{post.category}</span><span><CalendarDays className="w-3.5 h-3.5" /> <time dateTime={post.publishedAt}>{publishedDate(post.publishedAt)}</time></span></div>
              <h3><Link href={`/blogs/${post.slug}`}>{post.title}</Link></h3>
              <p>{post.excerpt}</p>
              <div className="blog-index-card-foot"><span>{readingMinutes(post.body)} min read</span><Link className="blog-read-link" href={`/blogs/${post.slug}`}>Read guide <ArrowRight className="w-4 h-4" /></Link></div>
            </article>)}
          </div>
        </> : <div className="blog-empty-state"><BookOpen className="w-7 h-7" /><h2>No guides found</h2><p>Try a different search phrase or choose another topic.</p><button type="button" onClick={() => { setQuery(''); setCategory('All topics'); }}>Clear filters</button></div>}
      </section>

      <aside className="blog-advisor-cta"><div><span className="section-eyebrow">Still have questions?</span><h2>Get help with your next step.</h2><p>Talk with an Insure Horizons advisor about the options that fit your situation.</p></div><Link href="/#contact">Contact an advisor <ArrowRight className="w-4 h-4" /></Link></aside>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replaceAll('<', '\\u003c') }} />
    </main>
  );
}
