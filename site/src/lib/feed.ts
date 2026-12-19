import type { Meta } from '../content/schema.js';

export type FeedItem = Pick<
  Meta,
  'id' | 'title' | 'summary' | 'version' | 'status' | 'type' | 'jobs' | 'created' | 'updated'
>;

function escapeXml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}

function rfc822(date: string): string {
  return new Date(`${date}T12:00:00Z`).toUTCString();
}

/**
 * Build an RSS 2.0 feed of public items (newest updated first).
 * Drafts and deprecated items are excluded.
 */
export function buildFeedXml(items: FeedItem[], siteUrl: string, limit = 50): string {
  const base = siteUrl.replace(/\/+$/, '');
  const publicItems = items
    .filter((item) => item.status !== 'draft' && item.status !== 'deprecated')
    .sort((a, b) => b.updated.localeCompare(a.updated) || a.title.localeCompare(b.title))
    .slice(0, limit);

  const lastBuild = publicItems[0]?.updated ?? new Date().toISOString().slice(0, 10);
  const itemXml = publicItems
    .map((item) => {
      const url = `${base}/library/${item.id}`;
      const categories = [item.type, item.status, ...item.jobs]
        .map((category) => `      <category>${escapeXml(category)}</category>`)
        .join('\n');
      return [
        '    <item>',
        `      <title>${escapeXml(item.title)}</title>`,
        `      <link>${escapeXml(url)}</link>`,
        `      <guid isPermaLink="true">${escapeXml(url)}</guid>`,
        `      <pubDate>${rfc822(item.updated)}</pubDate>`,
        `      <description>${escapeXml(item.summary)}</description>`,
        categories,
        '    </item>',
      ].join('\n');
    })
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>pmm-commons</title>
    <link>${escapeXml(base)}</link>
    <atom:link href="${escapeXml(`${base}/feed.xml`)}" rel="self" type="application/rss+xml" />
    <description>Tested AI skills, workflows, and stack recipes for product marketers.</description>
    <language>en</language>
    <lastBuildDate>${rfc822(lastBuild)}</lastBuildDate>
${itemXml}
  </channel>
</rss>
`;
}
