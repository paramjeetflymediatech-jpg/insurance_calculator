import { redirect } from 'next/navigation';

interface LegacyBlogArticleProps {
  params: Promise<{ slug: string }>;
}

export default async function LegacyBlogArticleRedirect({ params }: LegacyBlogArticleProps) {
  const { slug } = await params;
  redirect(`/blogs/${slug}`);
}
