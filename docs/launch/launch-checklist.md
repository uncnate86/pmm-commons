# Launch checklist

Ordered steps to take the repo from local-only to public. Items marked **[Nathan]** need his account, approval, or judgment. The repo and site are live; remaining steps are marked below.

## A. Decisions and accounts

- [x] Repo created and `main` pushed: https://github.com/uncnate86/pmm-commons (public, personal account `uncnate86`, name `pmm-commons`). D1/D2 now live.
- [x] GitHub Pages enabled with Source = GitHub Actions and deployed: https://uncnate86.github.io/pmm-commons/ (site builds with `SITE_URL=https://uncnate86.github.io/pmm-commons`, `SITE_ORIGIN=https://uncnate86.github.io`, `BASE_PATH=/pmm-commons/` in `deploy.yml`).
- [x] GitHub Discussions enabled; one welcome discussion exists in General: https://github.com/uncnate86/pmm-commons/discussions/1
- [x] Three Discussions categories created in the GitHub UI: "Show your workflow", "Skill requests", "Tool setups". "Office hours" was dropped as a category; monthly teardowns will be posted under "Show your workflow".
- [x] Welcome discussions seeded: one per category plus the General welcome post. (GitHub has no API for category creation, so the categories themselves were made in the web UI.)
- [x] Library populated with 30 items (28 skills, 1 workflow, 1 stack), all `graded` at 100/100 on the static grader.
- [x] `v1.0.0` GitHub release and tag published with notes in `docs/launch/release-notes-v1.0.0.md`.
- [x] Run-it-now `Launch in a Box` page live at https://uncnate86.github.io/pmm-commons/launch-in-a-box: three inputs build a copy-ready prompt pack in the browser; homepage and nav updated to lead with the outcome.
- [x] Public proof run live at https://uncnate86.github.io/pmm-commons/proof/launch-in-a-box: same prompt in Claude Code, Codex CLI, and Hermes Agent; raw outputs and rubric in `docs/proof/2026-12-19-launch-in-a-box/`; single-reviewer scores 98 / 92 / 89 with limits disclosed.
- [x] Flagship chain upgraded to the evidence standard (v1.1.0) and one-install bundle shipped: `launch-in-a-box-bundle.zip` installs the workflow plus three skill references in one `launch-in-a-box/` folder.
- [x] Plays catalog live at https://uncnate86.github.io/pmm-commons/plays with thirteen one-install plays covering all 28 skills, each with a run-it-now prompt pack and bundle: Launch in a Box, Positioning Sprint, Competitive Takedown, Enablement Refresh, Win/Loss to Action, Pricing Sprint, Market Entry Sprint, Customer Story Engine, Pre-Launch Audit, Analyst Briefing Kit, Release Update Kit, Category Narrative Sprint, Partner Go-to-Market Play. Saved company context can be injected into any prompt pack.
- [x] Company context builder live at https://uncnate86.github.io/pmm-commons/company-context; item pages cross-link "Used in plays"; CLI supports `add-play` against the live downloads URL.
- [ ] **[Nathan]** Review D3/D4/D5/D6 in `implementation-notes.md`: content license (placeholder CC BY 4.0), employer boundary, adjacent roles at launch, agentic-pmm.ai relationship. D4 currently: no Sinch names in the repo, seed content, or launch drafts.
- [ ] **[Nathan]** Register a domain if D1 changes from the placeholder. If a custom domain replaces GitHub Pages, set `SITE_ORIGIN`, `SITE_URL`, and clear `BASE_PATH` in `deploy.yml` (base `/`).
- [ ] **[Nathan]** Create the Buttondown account. Put the username in `site/src/data/site.ts` (`newsletter.buttondownUsername`); the form posts to Buttondown's embed endpoint. Current value `pmm-commons` is a placeholder.
- [ ] **[Nathan]** Optional: publish the CLI. See `cli/README.md` (npm name check, `npm pack --dry-run`, `npm publish --access public`).
- [ ] **[Nathan]** Optional: add `GRADER_API_KEY` as a repo secret to turn on the LLM safety veto in `grade.yml`. Without it the static grader still runs; forked PRs never receive the secret.

## B. Verify on the remote

- [x] The `validate` workflow passes on `main` (typecheck, unit tests, item validation, link check).
- [x] The `deploy` workflow deploys the site. Live checks: `/`, `/library`, `/library/positioning-canvas`, `/workflows`, `/contributors`, `/quality`, `/start`, `/search`, `/feed.xml`, `/downloads/positioning-canvas.zip`, and `/pagefind/pagefind-ui.js` all return 200; library filter and Pagefind UI load in a browser.
- [x] Test PR #2 edited `skills/positioning-canvas/README.md`: `validate` and `grade` both passed and the grader posted a sticky comment (`positioning-canvas 100/100`, per-check rows). PR closed without merging and branch deleted. Fork PRs still get the report as a workflow artifact only.
- [x] One Discussion exists in each of the three categories (Show your workflow, Skill requests, Tool setups), plus the General welcome post.
- [x] Launch and outreach drafts updated with live repo and site URLs.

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
