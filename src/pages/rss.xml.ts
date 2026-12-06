// お知らせの RSS 2.0（docs/20 §3.9）。新しい順に最新 20 件。本文は装飾を外した要約（200 文字まで）。
import { absUrl, posts, site } from '../lib/content';

const FEED_MAX = 20;
const SUMMARY_MAX = 200;

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Markdown の記号を落とした 1 行の要約（RSS リーダーで読める程度） */
const summarize = (md: string | undefined): string => {
  const plain = (md ?? '')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/[*_`~]+/g, '')
    .replace(/^\s*(?:#{1,6}|>|[-+]|\d+\.)\s+/gm, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  const chars = Array.from(plain);
  return chars.length > SUMMARY_MAX ? chars.slice(0, SUMMARY_MAX - 1).join('') + '…' : plain;
};

/** YYYY-MM-DD（日本時間の 0 時）→ RFC 822 */
const rfc822 = (date: string): string => new Date(`${date}T00:00:00+09:00`).toUTCString();

export function GET() {
  const list = posts.slice(0, FEED_MAX);
  const home = absUrl('/') ?? '/';
  const items = list
    .map((p, i) => {
      const link = absUrl(`/news/#post-${i + 1}`) ?? `/news/#post-${i + 1}`;
      const desc = summarize(p.body);
      return [
        '    <item>',
        `      <title>${esc(p.title)}</title>`,
        `      <link>${esc(link)}</link>`,
        `      <guid isPermaLink="false">${esc(`${home}news/${p.date}/${p.title}`)}</guid>`,
        `      <pubDate>${rfc822(p.date)}</pubDate>`,
        ...(desc ? [`      <description>${esc(desc)}</description>`] : []),
        '    </item>',
      ].join('\n');
    })
    .join('\n');
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>${esc(`${site.profile.name} のお知らせ`)}</title>
    <link>${esc(absUrl('/news/') ?? '/news/')}</link>
    <description>${esc(`${site.profile.name} の新着お知らせ`)}</description>
    <language>ja</language>
${items}
  </channel>
</rss>
`;
  return new Response(body, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
}
