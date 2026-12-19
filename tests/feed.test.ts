import { test } from 'node:test';
import assert from 'node:assert/strict';
import { buildFeedXml, type FeedItem } from '../site/src/lib/feed.js';

const base: FeedItem = {
  id: 'sample-item',
  title: 'Sample & Item',
  summary: 'A short summary with <tags> & ampersands.',
  version: '1.0.0',
  status: 'graded',
  type: 'skill',
  jobs: ['positioning-messaging'],
  created: '2026-12-19',
  updated: '2026-12-19',
};

test('buildFeedXml produces a valid RSS 2.0 document and escapes text', () => {
  const xml = buildFeedXml([base], 'https://example.com/');
  assert.match(xml, /^<\?xml version="1.0" encoding="UTF-8"\?>\n<rss version="2.0"/);
  assert.match(xml, /<title>Sample &amp; Item<\/title>/);
  assert.match(xml, /<description>A short summary with &lt;tags&gt; &amp; ampersands\.<\/description>/);
  assert.match(xml, /<link>https:\/\/example\.com\/library\/sample-item<\/link>/);
  assert.match(xml, /<atom:link href="https:\/\/example\.com\/feed\.xml" rel="self"/);
  assert.match(xml, /<category>positioning-messaging<\/category>/);
  assert.match(xml, /<pubDate>Sat, 19 Dec 2026 12:00:00 GMT<\/pubDate>/);
});

test('buildFeedXml excludes drafts and deprecated items', () => {
  const items: FeedItem[] = [
    { ...base, id: 'draft-item', status: 'draft' },
    { ...base, id: 'old-item', status: 'deprecated' },
    { ...base, id: 'live-item', status: 'peer-tested' },
  ];
  const xml = buildFeedXml(items, 'https://example.com');
  assert.doesNotMatch(xml, /draft-item/);
  assert.doesNotMatch(xml, /old-item/);
  assert.match(xml, /live-item/);
  assert.equal((xml.match(/<item>/g) ?? []).length, 1);
});

test('buildFeedXml sorts newest updated first and respects the limit', () => {
  const items: FeedItem[] = [
    { ...base, id: 'older', updated: '2026-12-01' },
    { ...base, id: 'newer', updated: '2026-12-20' },
    { ...base, id: 'middle', updated: '2026-12-10' },
  ];
  const xml = buildFeedXml(items, 'https://example.com', 2);
  const links = [...xml.matchAll(/<link>https:\/\/example\.com\/library\/([^<]+)<\/link>/g)].map((m) => m[1]);
  assert.deepEqual(links, ['newer', 'middle']);
});
