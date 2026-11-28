'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft, ArrowRight, ArrowUpRight, Calendar,
  CalendarDays, CheckCircle2, Clock, HelpCircle, Lightbulb,
  Phone, Share2, ShieldCheck, Sparkles, UserCheck
} from 'lucide-react';
import { BROKER_CONTACT } from '../data/providersData';
import type { BlogPost } from '../types/siteContent';

interface BlogArticleViewProps {
  post: BlogPost;
  otherPosts: BlogPost[];
  siteUrl: string;
}

function readingMinutes(body: string) {
  return Math.max(2, Math.ceil(body.trim().split(/\s+/).length / 200));
}

function formatArticleDate(dateStr: string) {
  return new Date(`${dateStr}T12:00:00`).toLocaleDateString('en-CA', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
}

function getRelatedProduct(category: string) {
  const cat = category.toLowerCase();
  if (cat.includes('visitor') || cat.includes('super visa')) {
    return {
      name: 'Super Visa Insurance',
      path: '/insurance/super-visa',
      tagline: 'IRCC-compliant coverage with pre-existing condition options.'
    };
  }
  if (cat.includes('life')) {
    return {
      name: 'Term Life Insurance',
      path: '/insurance/term-life',
      tagline: 'Preserve your family’s financial future and living standards.'
    };
  }
  return {
    name: 'Visitors to Canada Insurance',
    path: '/insurance/visitor-to-canada',
    tagline: 'Hospital and emergency medical protection while in Canada.'
  };
}

export function BlogArticleView({ post, otherPosts, siteUrl }: BlogArticleViewProps) {
  const [copied, setCopied] = useState(false);
  const minutes = readingMinutes(post.body);
  const formattedDate = formatArticleDate(post.publishedAt);
  const relatedProduct = getRelatedProduct(post.category);

  const paragraphs = post.body.split(/\n\s*\n/).filter(Boolean);

  const handleShare = async () => {
    const url = typeof window !== 'undefined' ? window.location.href : `${siteUrl}/blogs/${post.slug}`;
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      try {
        await navigator.clipboard.writeText(url);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      } catch {
        // clipboard fail silent fallback
      }
    }
  };

  return (
    <article className="article-page-container">
      {/* Article Hero Banner */}
      <header className="article-hero-section">
        <div className="article-hero-inner">
          <div className="article-nav-row">
            <Link className="article-back-button" href="/blogs">
              <ArrowLeft className="w-4 h-4" /> All Guides & Articles
            </Link>
            <div className="article-breadcrumbs">
              <Link href="/">Home</Link>
              <span>/</span>
              <Link href="/blogs">Blogs</Link>
              <span>/</span>
              <em>{post.category}</em>
            </div>
          </div>

          <div className="article-hero-badges">
            <span className="article-category-badge">{post.category}</span>
            <span className="article-read-time">
              <Clock className="w-3.5 h-3.5" /> {minutes} min read
            </span>
            <span className="article-verified-badge">
              <ShieldCheck className="w-3.5 h-3.5" /> Broker-Verified
            </span>
          </div>

          <h1 className="article-main-title">{post.title}</h1>
          <p className="article-main-excerpt">{post.excerpt}</p>

          <div className="article-author-byline">
            <div className="article-author-info">
              <div className="article-author-avatar">
                <UserCheck className="w-5 h-5" />
              </div>
              <div className="article-author-meta">
                <span className="author-name">Jas Hans, Certified Insurance Advisor</span>
                <span className="author-role">Independent Broker · Insure Horizons Team</span>
              </div>
            </div>

            <div className="article-date-share">
              <span className="article-date">
                <CalendarDays className="w-4 h-4" />
                <time dateTime={post.publishedAt}>{formattedDate}</time>
              </span>
              <button
                type="button"
                className="article-share-btn"
                onClick={handleShare}
                title="Copy article link"
              >
                <Share2 className="w-3.5 h-3.5" />
                <span>{copied ? 'Link Copied!' : 'Share'}</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main 2-Column Article Layout */}
      <div className="article-content-wrapper">
        <div className="article-body-column">
          {/* Key Takeaways Callout Box */}
          <div className="article-takeaways-card">
            <div className="takeaways-header">
              <Lightbulb className="w-5 h-5 text-amber-600" />
              <div>
                <h3>Key Takeaways at a Glance</h3>
                <small>Essential points to keep in mind before you apply</small>
              </div>
            </div>
            <ul className="takeaways-list">
              <li>
                <CheckCircle2 className="w-4 h-4" />
                <span>Compare underwriter exclusions and pre-existing stability terms alongside monthly premiums.</span>
              </li>
              <li>
                <CheckCircle2 className="w-4 h-4" />
                <span>Always verify policy deductibles (per-claim vs. per-policy) to understand your out-of-pocket exposure.</span>
              </li>
              <li>
                <CheckCircle2 className="w-4 h-4" />
                <span>Independent brokers can confirm eligibility with underwriters like TuGo, Manulife, and Allianz before purchase.</span>
              </li>
            </ul>
          </div>

          {/* Formatted Article Body */}
          <div className="article-rich-body">
            {paragraphs.map((paragraph, index) => {
              if (index === 0) {
                return (
                  <p key={index} className="article-lead-paragraph">
                    {paragraph}
                  </p>
                );
              }

              // After the 2nd paragraph, inject an advisor callout note
              if (index === 1 && paragraphs.length > 2) {
                return (
                  <div key={index}>
                    <p>{paragraph}</p>
                    <div className="article-advisor-callout">
                      <div className="advisor-callout-icon">
                        <Sparkles className="w-5 h-5" />
                      </div>
                      <div className="advisor-callout-content">
                        <strong>Advisor Insight from Jas Hans</strong>
                        <p>
                          “Insurance policies in Canada aren’t one-size-fits-all. When underwriting a policy,
                          insurers evaluate medical history, travel dates, and deductible structures differently.
                          Taking five minutes to speak with a broker can save thousands of dollars at claim time.”
                        </p>
                      </div>
                    </div>
                  </div>
                );
              }

              return <p key={index}>{paragraph}</p>;
            })}
          </div>

          {/* In-Article CTA Banner */}
          <div className="article-inline-cta">
            <div className="inline-cta-copy">
              <span className="section-eyebrow">Have questions about this?</span>
              <h3>Need personalized advice for your family?</h3>
              <p>
                Our licensed Canadian advisors are available by phone, email, or video consultation.
                Zero sales pressure and completely free guidance.
              </p>
            </div>
            <div className="inline-cta-actions">
              <Link className="button-primary" href="/contact">
                Talk to an advisor <ArrowRight className="w-4 h-4" />
              </Link>
              <a className="button-secondary" href={`tel:${BROKER_CONTACT.phone}`}>
                <Phone className="w-4 h-4" /> Call {BROKER_CONTACT.phone}
              </a>
            </div>
          </div>
        </div>

        {/* Right Sticky Sidebar */}
        <aside className="article-sidebar">
          {/* Advisor Card */}
          <div className="sidebar-widget advisor-sidebar-card">
            <div className="advisor-sidebar-badge">Licensed Broker</div>
            <div className="advisor-sidebar-header">
              <div className="advisor-avatar-circle">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <strong>{BROKER_CONTACT.leadAdvisor}</strong>
                <span>Certified Insurance Broker</span>
              </div>
            </div>
            <p className="advisor-sidebar-desc">
              Helping families across Alberta, Ontario, and British Columbia find clear, trusted protection.
            </p>
            <div className="advisor-sidebar-links">
              <a className="sidebar-action-call" href={`tel:${BROKER_CONTACT.phone}`}>
                <Phone className="w-4 h-4" /> {BROKER_CONTACT.phone}
              </a>
              <a
                className="sidebar-action-book"
                href={BROKER_CONTACT.bookingUrl}
                target="_blank"
                rel="noreferrer"
              >
                <Calendar className="w-4 h-4" /> Book a Discovery Call <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
            <small className="advisor-sidebar-license">{BROKER_CONTACT.licensing}</small>
          </div>

          {/* Related Coverage Calculator Card */}
          <div className="sidebar-widget quote-sidebar-card">
            <div className="quote-sidebar-icon">🍁</div>
            <div className="section-eyebrow">Instant Comparison</div>
            <h4>{relatedProduct.name}</h4>
            <p>{relatedProduct.tagline}</p>
            <Link className="button-primary quote-sidebar-btn" href={relatedProduct.path}>
              Compare plans online <ArrowRight className="w-4 h-4" />
            </Link>
            <div className="sidebar-carriers-list">
              <span>TuGo</span>
              <span>·</span>
              <span>Manulife</span>
              <span>·</span>
              <span>Allianz</span>
              <span>·</span>
              <span>21st Century</span>
            </div>
          </div>

          {/* Quick Help Box */}
          <div className="sidebar-widget help-sidebar-card">
            <div className="help-icon"><HelpCircle className="w-4 h-4" /></div>
            <div>
              <strong>Questions about coverage?</strong>
              <p>Email our broker team anytime for unbiased guidance.</p>
              <a href={`mailto:${BROKER_CONTACT.email}`}>{BROKER_CONTACT.email}</a>
            </div>
          </div>
        </aside>
      </div>

      {/* Other Guides / Next Reads Section */}
      {otherPosts.length > 0 && (
        <section className="article-next-reads-section">
          <div className="next-reads-header">
            <div>
              <div className="section-eyebrow">Continue Reading</div>
              <h2>More guides and insights</h2>
            </div>
            <Link className="all-guides-link" href="/blogs">
              View all articles <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="next-reads-grid">
            {otherPosts.slice(0, 3).map((item) => (
              <Link key={item.id} className="next-read-card" href={`/blogs/${item.slug}`}>
                <div className="next-read-category">{item.category}</div>
                <h3>{item.title}</h3>
                <p>{item.excerpt}</p>
                <div className="next-read-footer">
                  <span>
                    <CalendarDays className="w-3.5 h-3.5" />
                    <time dateTime={item.publishedAt}>{formatArticleDate(item.publishedAt)}</time>
                  </span>
                  <em>Read article <ArrowRight className="w-3.5 h-3.5" /></em>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
