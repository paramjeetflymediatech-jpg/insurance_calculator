import Link from 'next/link';
import { ArrowRight, CalendarDays } from 'lucide-react';
import type { BlogPost } from '../types/siteContent';

interface BlogSectionProps {
  heading: string;
  intro: string;
  posts: BlogPost[];
  archiveLink?: boolean;
  limit?: number;
}

export function BlogSection({ heading, intro, posts, archiveLink = true, limit = 3 }: BlogSectionProps) {
  const allPublishedPosts = posts.filter((post) => post.published).sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
  const publishedPosts = limit > 0 ? allPublishedPosts.slice(0, limit) : allPublishedPosts;
  if (!publishedPosts.length) return null;

  return (
    <section className="editorial-section blog-section" id="blog">
      <div className="editorial-heading">
        <div><div className="section-eyebrow">The Insure Horizons journal</div><h2>{heading}</h2><p>{intro}</p></div>
        {archiveLink && <Link className="editorial-heading-link" href="/blogs">All guides <ArrowRight className="w-4 h-4" /></Link>}
      </div>
      <div className="blog-card-grid">
        {publishedPosts.map((post) => (
          <article className="blog-card" key={post.id}>
            <div className="blog-card-topline"><span>{post.category}</span><span><CalendarDays className="w-3.5 h-3.5" /> <time dateTime={post.publishedAt}>{new Date(`${post.publishedAt}T12:00:00`).toLocaleDateString('en-CA', { year: 'numeric', month: 'short', day: 'numeric' })}</time></span></div>
            <h3><Link href={`/blogs/${post.slug}`}>{post.title}</Link></h3>
            <p>{post.excerpt}</p>
            <Link className="blog-read-link" href={`/blogs/${post.slug}`}>Read the guide <ArrowRight className="w-4 h-4" /></Link>
          </article>
        ))}
      </div>
    </section>
  );
}
