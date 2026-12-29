import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { slugifyCategory } from '../utils/blog';

export const GET: APIRoute = async ({ site }) => {
  const baseUrl = (site ?? new URL('https://akmalrafinursyabani.github.io')).toString().replace(/\/$/, '');
  const posts = (await getCollection('blog', ({ data }) => !data.draft)).sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf()
  );

  const categorySlugs = Array.from(new Set(posts.map((p) => slugifyCategory(p.data.category))));
  const latestDate = posts[0]?.data.pubDate.toISOString() ?? new Date().toISOString();

  const urls: Array<{ loc: string; lastmod?: string; priority: string }> = [
    { loc: `${baseUrl}/`, lastmod: latestDate, priority: '1.0' },
    { loc: `${baseUrl}/blog`, lastmod: latestDate, priority: '0.9' },
    ...categorySlugs.map((slug) => ({
      loc: `${baseUrl}/blog/category/${slug}`,
      lastmod: latestDate,
      priority: '0.7',
    })),
    ...posts.map((post) => ({
      loc: `${baseUrl}/blog/${post.id}`,
      lastmod: (post.data.updatedDate ?? post.data.pubDate).toISOString(),
      priority: '0.8',
    })),
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${u.loc}</loc>${u.lastmod ? `\n    <lastmod>${u.lastmod}</lastmod>` : ''}
    <priority>${u.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
