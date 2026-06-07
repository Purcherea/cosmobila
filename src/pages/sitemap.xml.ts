import type { APIRoute } from 'astro';
import { site } from '../data/site';

const pages = ['/', '/portofoliu', '/despre', '/contact'];

export const GET: APIRoute = () => {
  const now = new Date().toISOString().split('T')[0];
  const urls = pages
    .map((p) => {
      const loc = new URL(p, site.domain).href;
      const priority = p === '/' ? '1.0' : '0.8';
      return `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${now}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>${priority}</priority>\n  </url>`;
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
