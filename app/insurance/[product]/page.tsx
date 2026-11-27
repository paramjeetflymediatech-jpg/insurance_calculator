import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import App from '../../../src/App';
import { getProduct } from '../../../src/data/insuranceProducts';
import { getCanonicalUrl, getSiteContent, metadataImages } from '../../../src/lib/siteContent';

interface InsurancePageProps {
  params: Promise<{ product: string }>;
}

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }: InsurancePageProps): Promise<Metadata> {
  const { product: productId } = await params;
  const product = getProduct(productId);
  if (!product) return { title: 'Insurance | Insure Horizons' };
  const content = await getSiteContent();
  const seo = content.productSeo[productId];
  const title = seo?.title || `${product.name} | Insure Horizons`;
  const description = seo?.description || `${product.description} Compare illustrative estimates and talk with an Insure Horizons advisor.`;
  const canonical = getCanonicalUrl(content.siteUrl, seo?.canonicalPath || `/insurance/${productId}`);
  const images = metadataImages(content.siteUrl, seo?.ogImage || '');
  return {
    title,
    description,
    alternates: canonical ? { canonical } : undefined,
    openGraph: { type: 'website', title: seo?.ogTitle || title, description: seo?.ogDescription || description, url: canonical, images },
    twitter: { card: 'summary_large_image', title: seo?.ogTitle || title, description: seo?.ogDescription || description, images }
  };
}

export default async function InsurancePage({ params }: InsurancePageProps) {
  const { product: productId } = await params;
  const product = getProduct(productId);
  if (!product) notFound();
  const content = await getSiteContent();
  return <App key={product.id} initialProductId={product.id} initialSiteContent={content} />;
}
