export interface SeoSettings {
  title: string;
  description: string;
  canonicalPath: string;
  ogTitle: string;
  ogDescription: string;
  ogImage: string;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  body: string;
  category: string;
  publishedAt: string;
  published: boolean;
  seoTitle: string;
  seoDescription: string;
  ogImage: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface SiteContent {
  siteUrl: string;
  homeSeo: SeoSettings;
  blogSeo: SeoSettings;
  contactSeo: SeoSettings;
  aboutSeo?: SeoSettings;
  blogHeading: string;
  blogIntro: string;
  faqHeading: string;
  faqIntro: string;
  productSeo: Record<string, SeoSettings>;
  blogPosts: BlogPost[];
  faqs: FaqItem[];
}
