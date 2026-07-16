import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

const staticPages = ['/', '/projects', '/intake', '/thank-you'];
type SitemapUrl = { loc: string; lastmod?: string };

export const GET: APIRoute = async ({ site }) => {
  const labs = await getCollection('labs');
  const urls: SitemapUrl[] = [
    ...staticPages.map((path) => ({ loc: new URL(path, site).href })),
    ...labs.map((lab) => ({
      loc: new URL(`/labs/${lab.id}`, site).href,
      lastmod: (lab.data.updatedDate ?? lab.data.pubDate).toISOString(),
    })),
  ];

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (url) => `  <url>
    <loc>${url.loc}</loc>${url.lastmod ? `\n    <lastmod>${url.lastmod}</lastmod>` : ''}
  </url>`
  )
  .join('\n')}
</urlset>`;

  return new Response(body, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
