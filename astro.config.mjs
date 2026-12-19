import { defineConfig } from 'astro/config';

// SITE_URL and BASE_PATH let the same build serve from a root domain
// (for example a custom domain) or a GitHub Pages project subpath.
const siteUrl = process.env.SITE_ORIGIN || 'https://uncnate86.github.io';
const base = process.env.BASE_PATH || '/';

export default defineConfig({
  srcDir: './site/src',
  publicDir: './site/public',
  outDir: './site/dist',
  site: siteUrl,
  base,
  trailingSlash: 'ignore',
});
