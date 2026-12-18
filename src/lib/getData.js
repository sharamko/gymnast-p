import strapiConfig from '@/strapiConfig';

export async function getData(locale, document, slug) {
  try {
    const response = await fetch(
      slug
        ? `${strapiConfig.api}/api/${document}?pLevel=5&filters[slug][$eq]=${slug}&locale=${locale}`
        : `${strapiConfig.api}/api/${document}?pLevel=5&locale=${locale}`,
      {
        headers: {
          Authorization: `Bearer ${process.env.API_TOKEN}`,
        },
        next: { revalidate: 10 },
      }
    );

    if (!response.ok) return null;

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Ошибка при запросе данных:', error);
    return null;
  }
}

export async function getDataNoCache(locale, document, slug) {
  try {
    const response = await fetch(
      slug
        ? `${strapiConfig.api}/api/${document}?pLevel=5&filters[slug][$eq]=${slug}&locale=${locale}`
        : `${strapiConfig.api}/api/${document}?pLevel=5&locale=${locale}`,
      {
        cache: 'no-store',
        headers: {
          Authorization: `Bearer ${process.env.API_TOKEN}`,
        },
      }
    );

    if (!response.ok) return null;

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Ошибка при запросе данных:', error);
    return null;
  }
}
