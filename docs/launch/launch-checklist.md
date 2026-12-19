# Launch checklist

Ordered steps to take the repo from local-only to public. Items marked **[Nathan]** need his account, approval, or judgment. Nothing in this repo has been pushed or published yet.

## A. Decisions and accounts (before any public link)

- [ ] **[Nathan]** Answer D1–D6 in `implementation-notes.md`: name/domain, owner account/org, content license, employer boundary, adjacent roles at launch, agentic-pmm.ai relationship.
- [ ] **[Nathan]** Register the domain if D1 changes from the placeholder; update `astro.config.mjs` / `SITE_URL` and `site/src/data/site.ts`.
- [ ] **[Nathan]** Create the GitHub repo (or org) and push `main`. Update `site/src/data/site.ts` (`github.owner`, `github.repo`) and `GITHUB_BASE` links in `GOVERNANCE.md`, `CONTRIBUTING.md`, issue templates, and `docs/launch/*` if the owner/repo differs from `uncnate86/pmm-commons`.
- [ ] **[Nathan]** Enable GitHub Pages with Source = GitHub Actions. The `deploy.yml` workflow builds and deploys `site/dist`.
- [ ] **[Nathan]** Run the "setup discussions" workflow (`.github/workflows/setup-github.yml`) once. It enables Discussions, creates "Show your workflow", "Skill requests", "Tool setups", and "Office hours", and seeds one welcome discussion in each. Local dry run: `npx tsx tools/setup-github.ts --dry-run`.
- [ ] **[Nathan]** Create the Buttondown account. Put the username in `site/src/data/site.ts` (`newsletter.buttondownUsername`); the form posts to Buttondown's embed endpoint.
- [ ] **[Nathan]** Optional: publish the CLI. See `cli/README.md` (npm name check, `npm pack --dry-run`, `npm publish --access public`).
- [ ] **[Nathan]** Optional: add `GRADER_API_KEY` as a repo secret to turn on the LLM safety veto in `grade.yml`. Without it the static grader still runs; forked PRs never receive the secret.

## B. Verify on the remote

- [ ] The `validate` workflow passes on `main` (typecheck, unit tests, item validation, link check).
- [ ] The `deploy` workflow deploys the site; open the Pages URL and check `/`, `/library`, an item page, `/workflows`, `/contributors`, `/quality`, `/start`, `/search`, and `/feed.xml`.
- [ ] Open a test PR that edits one seed item slightly. Confirm the `grade` workflow posts one grader comment and updates it on later pushes instead of adding a second comment. (Same-repo PRs get the comment; fork PRs get the report as a workflow artifact only.)
- [ ] Confirm one Discussion exists in each of the four categories.
- [ ] Add the site and repo URLs to `docs/launch/linkedin-launch-post.md` and `docs/launch/community-posts.md`.

## C. Founding contributors

- [ ] **[Nathan]** Send the invite in `docs/launch/community-posts.md` to 10–15 people in his network (PMM, PM, enablement, competitive intel). Target: 5–10 yeses.
- [ ] **[Nathan]** Confirm each person's credit line (name, role, company optional; D4 says keep employer names out unless they want them).
- [ ] Add confirmed handles to `site/src/data/founding-contributors.yaml`; the contributors page shows a "Founding contributor" badge and lists them at the top.
- [ ] Ask each founding contributor for one of: one item, two peer reviews, or a test of the "first 30 minutes" path.
- [ ] Ensure 5–10 items from founding contributors are in the repo before the public launch post.

## D. Launch day

- [ ] **[Nathan]** Publish the LinkedIn post from `docs/launch/linkedin-launch-post.md` with links in the first comment.
- [ ] **[Nathan]** Post the PMA community version and the relevant Slack versions from `docs/launch/community-posts.md`.
- [ ] Confirm the newsletter form on `/` points to the live Buttondown account.
- [ ] Watch new issues and PRs; respond to every first PR within two working days.

## E. First 90 days

- [ ] Run the monthly workflow teardown from `docs/launch/monthly-teardown.md`; record or write up episode 1.
- [ ] Recruit a second maintainer before 50 items or 100 contributors (see `GOVERNANCE.md`).
- [ ] Review metrics monthly with `npm run metrics` (see `docs/launch/metrics.md`).
- [ ] 90-day targets: 30 items, 15 contributors, 5 approved items, 300 GitHub stars, 500 newsletter subscribers. Adjust once real numbers are in.
