import { readFile, rename, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { SiteContent } from '../types/siteContent';

const contentFile = join(process.cwd(), 'content', 'site-content.json');

export async function getSiteContent(): Promise<SiteContent> {
  const raw = await readFile(contentFile, 'utf8');
  return JSON.parse(raw) as SiteContent;
}

export function isSiteContent(value: unknown): value is SiteContent {
  if (!value || typeof value !== 'object') return false;
  const content = value as Partial<SiteContent>;
  const isSeo = (seo: unknown) => {
    if (!seo || typeof seo !== 'object') return false;
    return ['title', 'description', 'canonicalPath', 'ogTitle', 'ogDescription', 'ogImage']
      .every((key) => typeof (seo as Record<string, unknown>)[key] === 'string');
  };
  const validPost = (post: unknown) => {
    if (!post || typeof post !== 'object') return false;
    const item = post as Record<string, unknown>;
    return ['id', 'slug', 'title', 'excerpt', 'body', 'category', 'publishedAt', 'seoTitle', 'seoDescription', 'ogImage']
      .every((key) => typeof item[key] === 'string') && typeof item.published === 'boolean' &&
      /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(String(item.slug)) &&
      /^\d{4}-\d{2}-\d{2}$/.test(String(item.publishedAt)) &&
      (!item.published || (Boolean(String(item.title).trim()) && Boolean(String(item.excerpt).trim()) && Boolean(String(item.body).trim())));
  };
  const validFaq = (faq: unknown) => {
    if (!faq || typeof faq !== 'object') return false;
    const item = faq as Record<string, unknown>;
    return ['id', 'question', 'answer'].every((key) => typeof item[key] === 'string') &&
      Boolean(String(item.question).trim()) && Boolean(String(item.answer).trim());
  };

  let hasValidSiteUrl = false;
  try { hasValidSiteUrl = Boolean(new URL(String(content.siteUrl)).host); } catch { hasValidSiteUrl = false; }
  return hasValidSiteUrl && isSeo(content.homeSeo) && isSeo(content.blogSeo) && isSeo(content.contactSeo) &&
    (!content.aboutSeo || isSeo(content.aboutSeo)) &&
    typeof content.blogHeading === 'string' && typeof content.blogIntro === 'string' &&
    typeof content.faqHeading === 'string' && typeof content.faqIntro === 'string' &&
    !!content.productSeo && typeof content.productSeo === 'object' &&
    Object.values(content.productSeo).every(isSeo) &&
    Array.isArray(content.blogPosts) && content.blogPosts.length <= 100 && content.blogPosts.every(validPost) &&
    Array.isArray(content.faqs) && content.faqs.length <= 100 && content.faqs.every(validFaq) &&
    new Set(content.blogPosts.map((post) => post.slug)).size === content.blogPosts.length &&
    new Set(content.blogPosts.map((post) => post.id)).size === content.blogPosts.length &&
    new Set(content.faqs.map((faq) => faq.id)).size === content.faqs.length;
}

export async function saveSiteContent(content: SiteContent): Promise<void> {
  const tempFile = `${contentFile}.tmp`;
  await writeFile(tempFile, `${JSON.stringify(content, null, 2)}\n`, 'utf8');
  await rename(tempFile, contentFile);
}

export function getCanonicalUrl(siteUrl: string, canonicalPath: string): string | undefined {
  try {
    return new URL(canonicalPath || '/', siteUrl).toString();
  } catch {
    return undefined;
  }
}

export function metadataImages(siteUrl: string, image: string) {
  if (!image) return undefined;
  try {
    return [new URL(image, siteUrl).toString()];
  } catch {
    return undefined;
  }
}
