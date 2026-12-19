// Site-wide constants. Update these once the repo and domain exist.
export const SITE = {
  name: 'pmm-commons',
  title: 'pmm-commons: the open workbench for product marketers',
  description:
    'Tested AI workflows you can fork, run in any agent, and improve in public. Skills, workflows, and stack recipes for product marketers and adjacent roles.',
  tagline: 'The open-source workbench for product marketers: tested AI workflows you can fork, run in any agent, and improve in public.',
  github: {
    owner: 'uncnate86',
    repo: 'pmm-commons',
  },
  newsletter: {
    // Buttondown embed URL goes here in Phase 4. Empty string shows the placeholder note.
    action: '',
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
