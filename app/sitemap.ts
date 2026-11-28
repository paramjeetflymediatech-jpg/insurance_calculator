import type { MetadataRoute } from 'next';
import { INSURANCE_PRODUCTS } from '../src/data/insuranceProducts';
import { getSiteContent } from '../src/lib/siteContent';

export const dynamic = 'force-dynamic';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const content = await getSiteContent();
  const url = (path: string) => new URL(path, content.siteUrl).toString();
  const posts = content.blogPosts.filter((post) => post.published);
  return [
    { url: url('/'), changeFrequency: 'weekly', priority: 1 },
    { url: url('/about'), changeFrequency: 'monthly', priority: 0.7 },
    { url: url('/contact'), changeFrequency: 'monthly', priority: 0.6 },
    { url: url('/blogs'), changeFrequency: 'weekly', priority: 0.8 },
    ...INSURANCE_PRODUCTS.map((product) => ({ url: url(`/insurance/${product.id}`), changeFrequency: 'monthly' as const, priority: 0.75 })),
    ...posts.map((post) => ({ url: url(`/blogs/${post.slug}`), lastModified: new Date(`${post.publishedAt}T12:00:00`), changeFrequency: 'monthly' as const, priority: 0.65 }))
  ];
}
