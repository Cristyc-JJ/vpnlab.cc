import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { BRANDS, VERIFIED_DATE } from '../data/brands';

const SITE = 'https://vpnlab.cc';

const staticPaths = [
  '/',
  '/airport/',
  '/ranking/',
  '/brands/',
  '/price/',
  '/cheap-airport/',
  '/stable-airport/',
  '/dedicated-line/',
  '/tizi/',
  '/vpn/',
  '/vpn-vs-airport/',
  '/tutorials/',
  '/tutorials/windows/',
  '/tutorials/android/',
  '/tutorials/ios/',
  '/knowledge/',
  '/tools/',
  '/connection-help/',
  '/subscription-guide/',
  '/reviews/',
  '/risk-warning/',
  '/methodology/',
  '/editorial-policy/',
  '/disclosure/',
  '/categories/',
  '/tags/',
  '/archives/',
  '/about/',
  '/privacy/',
  '/terms/',
  '/disclaimer/',
  '/corrections/',
  '/updates/',
];

export const GET: APIRoute = async () => {
  const articles = await getCollection('articles');

  const urls: { loc: string; lastmod: string }[] = [];

  for (const p of staticPaths) {
    urls.push({ loc: `${SITE}${p}`, lastmod: VERIFIED_DATE });
  }

  for (const b of BRANDS) {
    urls.push({ loc: `${SITE}/brands/${b.slug}/`, lastmod: b.verifiedDate });
    urls.push({ loc: `${SITE}/reviews/${b.slug}/`, lastmod: b.verifiedDate });
  }

  for (const a of articles) {
    // Exclude duplicate review mirror URLs (canonicalized to /reviews/<brandSlug>/)
    if (a.data.category === 'review' && a.data.brandSlug) continue;
    urls.push({ loc: `${SITE}/articles/${a.id}/`, lastmod: a.data.updatedDate });
  }

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<?xml-stylesheet type="text/xsl" href="/sitemap.xsl"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${u.lastmod}</lastmod>
  </url>`
  )
  .join('\n')}
</urlset>
`;

  return new Response(body, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
