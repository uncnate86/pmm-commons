// Site-wide constants. Update these once the repo and domain exist.
const envBase =
  (import.meta as unknown as { env?: { BASE_URL?: string } }).env?.BASE_URL || '/';

/** Base path without a trailing slash, or '' when the site is served from the root. */
export const BASE_PATH = envBase === '/' ? '' : envBase.replace(/\/+$/, '');

/** Prefix a root-relative site path with the deploy base path. */
export function withBase(path: string): string {
  if (!BASE_PATH) return path;
  return `${BASE_PATH}${path.startsWith('/') ? path : `/${path}`}`;
}

export const SITE = {
  name: 'pmm-commons',
  title: 'pmm-commons: launch-ready PMM workflows in any agent',
  description:
    'Fill three fields and get a filled Launch in a Box prompt pack for Claude, Codex, Hermes, ChatGPT, or Gemini. Open-source skills, workflows, and stack recipes for product marketers, with an example, an eval, and versioning for every item.',
  tagline: 'Launch-ready PMM workflows you can run in any agent, fork, and improve in public.',
  // Deployed to GitHub Pages at /pmm-commons. Override at build time with SITE_URL.
  url: process.env.SITE_URL || 'https://uncnate86.github.io/pmm-commons',
  github: {
    owner: 'uncnate86',
    repo: 'pmm-commons',
  },
  newsletter: {
    // Buttondown username (the part after buttondown.com/). Placeholder until the account exists.
    buttondownUsername: 'pmm-commons',
    note: 'Weekly workflow teardown. No spam, unsubscribe anytime.',
  },
};

export const GITHUB_BASE = `https://github.com/${SITE.github.owner}/${SITE.github.repo}`;

export function githubBlob(path: string): string {
  return `${GITHUB_BASE}/blob/main/${path}`;
}

export function githubEdit(path: string): string {
  return `${GITHUB_BASE}/edit/main/${path}`;
}
