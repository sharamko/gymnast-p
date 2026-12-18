import { getData } from '@/lib/getData';
import Docs from '@/pages/docs/Docs';
import { notFound } from 'next/navigation';

export default async function Cookie({ params }) {
  const { slug } = await params;
  const document = await getData('en', 'docs', slug);
  if (!document || !document?.data[0]) {
    return notFound();
  }

  return <Docs data={document?.data[0]} />;
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const document = await getData('en', 'docs', slug);

  if (!document || !document?.data[0]) {
    return {
      title: '404',
      description: 'Not Found',
      keywords: null,
    };
  }

  const { seo } = document?.data[0];
  return {
    title: seo?.title || '404',
    description: seo?.description || 'Not Found',
    keywords: seo?.keywords
      ? seo.keywords?.split(',')?.map((keyword) => keyword.trim())
      : null,
  };
}
