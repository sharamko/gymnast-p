import { getData } from '@/lib/getData';
import GalleryPage from '@/pages/GalleryPage';
import { notFound } from 'next/navigation';

export default async function Camps() {
  const document = await getData('en', 'mainpage');
  const galleryData = await getData('en', 'gallery');

  if (!document || !galleryData) {
    return notFound();
  }

  const { seo } = galleryData?.data;

  const jsonLdWebsite = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: seo?.title || 'Grand Rhythmic Gymnastics Academy',
    url: process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
  };

  const jsonLdOrganization = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Grand Rhythmic Gymnastics Academy',
    url: process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
    logo: `${
      process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'
    }/android-chrome-512x512.png`,
    areaServed: {
      '@type': 'Place',
      name: 'San Diego',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'San Diego',
        addressRegion: 'CA',
        postalCode: '92101',
        addressCountry: 'US',
      },
    },
    sameAs: [
      'https://www.instagram.com/grand_rhythmics_',
      'https://yelp.to/7FeqfG3j74',
    ],
  };

  return (
    <>
      <GalleryPage
        page="camps"
        data={document?.data}
        galleryData={galleryData.data.gallery}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdWebsite) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdOrganization) }}
      />
    </>
  );
}

export async function generateMetadata() {
  const document = await getData('en', 'gallery');

  if (!document) {
    return {
      title: '404',
      description: 'Not Found',
      keywords: null,
    };
  }

  const { seo } = document?.data;
  return {
    title: seo?.title || '404',
    description: seo?.description || 'Not Found',
    keywords: seo?.keywords
      ? seo.keywords?.split(',')?.map((keyword) => keyword.trim())
      : null,
    openGraph: {
      title: seo?.title,
      description: seo?.description,
      url: process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
      siteName: seo?.title,
      images: [
        {
          url: `${
            process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'
          }/android-chrome-512x512.png`,
          width: 512,
          height: 512,
          alt: 'Rhythmic Gymnastics',
        },
      ],
      type: 'website',
    },
  };
}
