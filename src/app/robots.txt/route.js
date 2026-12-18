export async function GET() {
  // prettier-ignore-start
  const robotsTxt = `
User-agent: *
Disallow: /api

Sitemap: ${
    process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'
  }/sitemap.xml

       
    `.trim();
  // prettier-ignore-end
  return new Response(robotsTxt, {
    headers: {
      'Content-Type': 'text/plain',
    },
  });
}
