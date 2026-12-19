import type { APIRoute } from 'astro';
import { loadLibrary } from '../lib/content';
import { buildFeedXml } from '../lib/feed';
import { SITE } from '../data/site';

export const GET: APIRoute = () => {
  const xml = buildFeedXml(loadLibrary(), SITE.url);
  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
