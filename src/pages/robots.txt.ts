import type { APIRoute } from 'astro';
import { SITE_URL } from 'astro:env/client';

export const GET: APIRoute = ({ site }) => {
  const siteUrl = site?.toString() || SITE_URL;

  const cleanUrl = siteUrl.replace(/\/$/, '');

  const robotsTxt = `User-agent: *
Allow: /

Sitemap: ${cleanUrl}/sitemap-index.xml
`.trim();

  return new Response(robotsTxt, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};
