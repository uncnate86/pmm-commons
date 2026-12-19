import { defineConfig } from 'astro/config';

export default defineConfig({
  srcDir: './site/src',
  publicDir: './site/public',
  outDir: './site/dist',
  site: process.env.SITE_URL || 'https://pmm-commons.pages.dev',
  trailingSlash: 'ignore',
});
