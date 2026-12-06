import { absUrl, site } from '../lib/content';

export function GET() {
  const headers = { 'Content-Type': 'text/plain; charset=utf-8' };
  if (site.seo.noindex) return new Response('User-agent: *\nDisallow: /\n', { headers });
  const sitemap = absUrl('/sitemap.xml');
  return new Response(['User-agent: *', 'Allow: /', ...(sitemap ? [`Sitemap: ${sitemap}`] : [])].join('\n') + '\n', {
    headers,
  });
}
