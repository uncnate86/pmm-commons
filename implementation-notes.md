# implementation-notes.md

Plan: `.hermes/plans/2026-12-19_075210-pmm-workflow-commons.md`
Repo: `~/Documents/GitHub/pmm-commons` (local git only; nothing pushed, no GitHub repo created yet)

## Status

- Phase 0: open decisions answered with placeholders (below).
- Phase 1: built and verified.
- Phase 2: built and verified.
- Phase 3: built and verified locally, including a clean-clone build; GitHub Pages deploy and the issue-to-PR workflow cannot run until a remote exists.
- Phase 4: built and verified locally; PR comment posting, live Discussions creation, and live Buttondown signup need a remote/account and remain unverified.
- Phase 5: launch assets drafted (checklist, LinkedIn post, community posts, teardown plan, metrics); repo pushed public, GitHub Pages deployed, Discussions enabled with three categories (Show your workflow, Skill requests, Tool setups) and welcome posts, PR grader comment verified on a test PR. Remaining: Buttondown, CLI publish, founding-contributor recruiting, public posts.

## Placeholder answers for open decisions

| ID | Decision | Placeholder | How to change |
|---|---|---|---|
| D1 | Name and domain | `pmm-commons`; repo live under that name; no custom domain | Register a domain and set `SITE_ORIGIN`/`SITE_URL`/`BASE_PATH` in `deploy.yml`, or rename the repo |
| D2 | Owner account | Personal `uncnate86` (live) | Transfer repo to an org later (GitHub redirects old URLs) |
| D3 | Content license | MIT for code; content defaults to `CC-BY-4.0` | Change schema `LICENSES` default and template metas |
| D4 | Lane and employer boundary | Personal side project; Sinch not named in author lines, seed content, or launch drafts; no Sinch-confidential material | Edit author entries and examples before launch |
| D5 | Adjacent roles at launch | `roles` field supports all roles from day one; messaging PMM-first | Copy on home page and README |
| D6 | Relationship to agentic-pmm.ai | Not contacted yet; no copied content; not named in launch drafts | Nathan to reach out before launch |

## Deviations

- **Added two optional `meta.yaml` fields, `grader_score` and `approved_by`.** The plan's schema has no field to carry the evidence for `graded` and `approved` statuses, so `validate.ts` could not reject unsupported status claims without them. `grader_score` is a 0–100 integer; `approved_by` is a list of GitHub handles from `maintainers` in `REVIEWERS.yaml`.
- **`REVIEWERS.yaml` has two lists, `reviewers` and `maintainers`.** The plan names the file for peer-review handles; `approved` also needs a maintainer sign-off, so `maintainers` was added in the same file. The maintainer list doubles as the CODEOWNERS owner.
- **`validate.ts` also checks type-vs-folder and `depends_on` targets.** Not named in Phase 1 acceptance, but cheap and prevents dangling workflow dependencies. The schema also adds a minimum summary length of 10 characters and title max 80.
- **Link checking is opt-in locally (`npm run validate -- --links`) and runs in CI as its own step.** Keeps local validation offline-safe.
- **Zod pinned to `^4.6.7`, not 3.x.** The 3.x line has a high-severity advisory (GHSA-mrhx-c7xc-m3w5); the schema code works unchanged on Zod 4.
- **Templates are validated in a relaxed mode.** Template folders (`templates/skill/` etc.) keep placeholder ids (`skill-template`, ...) that do not match their folder names, so the folder-name-equals-id rule is skipped for templates only. Required files, schema, and safety checks still run on them.
- **`GOVERNANCE.md` says approved items still appear in default browse.** The plan hides only `draft` and `deprecated`; I followed the plan.
- **Site content loading uses a build-time loader instead of Astro content collections.** `site/src/lib/content.ts` reads `skills/`, `workflows/`, and `stacks/` with `node:fs` during the build and validates each `meta.yaml` with the same Zod schema (`site/src/content/schema.ts`). This avoids content-loader path globs across the repo/site boundary and keeps the build deterministic. The site is still static and adding a folder still publishes with no site code change.
- **Astro project root is the repo root, with `srcDir: ./site/src` and `outDir: ./site/dist`.** This makes the plan's `npm ci && npm run build` work from the repo root while source stays under `site/`.
- **Grader trigger check requires frontmatter `description` for skills only** (Agent Skills discovery); workflows and stacks are not Agent Skills files.
- **Grader safety: optional LLM pass is a safety veto only.** When `GRADER_API_KEY` exists it asks an OpenAI-compatible chat endpoint (`GRADER_API_URL`, `GRADER_MODEL` override) whether the entry file instructs fabrication; a yes sets the 5-point safety criterion to 0. It never changes the other 95 points and skips silently when the secret is missing.
- **Deployment uses GitHub Pages** (`actions/deploy-pages`) as the placeholder host from the plan's "Cloudflare Pages or GitHub Pages" choice. Switch `deploy.yml` if Nathan picks Cloudflare Pages.
- **Extra issue templates and parser script.** Added `submit-skill.yml` (the non-developer submission form), `skill-request.yml`, `bug.yml`, `review.yml`, plus `tools/issue-to-pr.ts` and `.github/workflows/issue-to-pr.yml`. The action triggers when a `submission` issue gets the `accepted` label.
- **Site URL placeholder** is `https://pmm-commons.pages.dev` in `astro.config.mjs`; override with `SITE_URL` at build time. GitHub links in `site/src/data/site.ts` point to `uncnate86/pmm-commons`, which does not exist yet.
- **Home page featured items fall back to curated starter skills** when no item is `approved` yet.
- **Added optional `credit` field to `meta.yaml` for adapted content.** Adapted items keep `license: MIT`, name their upstream repo and copyright in `credit`, credit the source in `README.md`, and list the source repos with MIT notices in `THIRD_PARTY_NOTICES.md`. The site shows the credit line on item pages.
- **Added the run-it-now Launch in a Box page (`/launch-in-a-box`).** Three required fields generate a copy-ready prompt pack in the browser from the public workflow and three skill files, with copy and download buttons, install links, and the rendered fictional example output. The homepage hero and nav now lead with this outcome; the prompt builder lives in `site/src/lib/launch-play.ts` and is unit-tested.
- **Added the first public proof run (`/proof/launch-in-a-box`).** Same prompt run in Claude Code, Codex CLI, and Hermes Agent on the fictional Harbor Metrics dataset. Raw outputs and a public rubric live in `docs/proof/2026-12-19-launch-in-a-box/`; scored Claude 98, Hermes 92, Codex 89 by a single Hermes reviewer, with self-review and fictional-dataset limits disclosed on the page.
- **Upgraded the flagship Launch in a Box chain to the evidence standard (v1.1.0).** `positioning-canvas`, `launch-brief`, and `messaging-house-check` now require inputs or stop, print a readback and missing list, tie every claim to proof or a bracketed gap, cap attributes at 3 and the statement at 35 words, name a risk, use a shared banned-words reference, and return a verdict, claim map, and readiness handoff. Examples updated; workflow instructions updated.
- **Shipped the one-install bundle system and four plays.** `bundles/<id>/` holds `bundle.yaml`, `SKILL.md`, and `README.md`; `tools/bundles.ts` builds one zip per bundle (`site/public/downloads/<id>-bundle.zip`) with the entry skill plus `references/` copies of the workflow (when present), every chained skill, and banned words. Plays: `launch-in-a-box`, `positioning-sprint`, `competitive-takedown`, `enablement-refresh`, `win-loss-to-action`, `pricing-sprint`, `market-entry-sprint`, `customer-story-engine`. Generic run-it-now pages live at `/plays/<id>` using `site/src/lib/plays.ts`, `site/src/lib/play-prompt.ts`, and a `/plays` catalog; homepage and nav link them. Tests cover every bundle's entries and prompt builder.
- **Added optional `authors[].linkedin` URLs.** Schema validates LinkedIn profile or company URLs; item pages, the contributors index, and contributor pages show a LinkedIn link next to GitHub; all 30 seed items carry Nathan's profile URL; templates, CONTRIBUTING.md, and the submit-skill issue form collect it.
- **Closed the attribution gap in downloaded artifacts.** All 20 adapted item folders now include an `ATTRIBUTION.md` with the source repo, upstream copyright, and MIT text, so single-item zips carry the notice. Bundle zips get a generated `THIRD_PARTY_NOTICES.md` covering the adapted skills they contain (or stating that all skills are original). `tools/attribution.ts` owns the notices; tests check both item and bundle attribution; `CONTRIBUTING.md` documents the rule for adapters.
- **Added the company context builder (`/company-context`).** Browser form covering the full `templates/company-context.md` structure (product, ICP, three competitor rows, voice and proof, positioning) generates a filled markdown file with copy, download, and localStorage draft save; linked from Start, play pages, plays catalog, and context-file item pages. Builder logic in `site/src/lib/company-context.ts`, unit-tested.
- **Added "Used in plays" to item pages** with play and bundle links; **CLI gained `add-play <play>`** to install one `<play>-bundle.zip` into `claude`, `codex`, or `hermes`; default download source now points at the live GitHub Pages downloads URL and CLI version is 1.8.0. CLI tests cover `add-play` install and chat-tool rejection.
- **Added three more plays (11 total):** `prelaunch-audit` (launch readiness → messaging audit → AI PMM review), `analyst-briefing-kit` (competitor profile → product communications plan → analyst briefing prep), `release-update-kit` (product communications plan → release-notes-to-customer-update → AI PMM review). All three use existing skills; 30 items and 11 bundles remain validated/graded.
- **Play prompt packs can include the saved company context.** Both the generic play page and Launch in a Box read the builder draft from `localStorage` (`pmm-company-context-v1`), show an opt-out checkbox when a draft exists, and append `## Company context (from your builder)` to the generated prompt via `buildPlayPrompt(..., companyContext)` / `buildPrompt(..., companyContext)`. No data leaves the browser.
- **Added two more plays (13 total), covering all 28 skills in at least one play:** `category-narrative-sprint` (category point of view → message house → output quality check) and `partner-gtm-play` (partner marketing → launch strategy → PMM metrics). All 13 bundles build and include attribution notices; 55 pages built.
- **`grade.yml` updates one sticky comment (`<!-- pmm-commons-grader -->`) instead of posting a new comment on every push.** Fork pull requests receive a read-only token, so the report is uploaded as a workflow artifact there and the comment step runs only for same-repo PRs.
- **RSS feed is a static Astro endpoint (`site/src/pages/feed.xml.ts`) generated at build time**, limited to 50 public items (drafts and deprecated excluded), with type/status/job categories. XML builder lives in `site/src/lib/feed.ts` and is unit-tested.
- **Newsletter uses the Buttondown embed POST endpoint with placeholder username `pmm-commons`.** The form action is derived from `site/src/data/site.ts`; create the Buttondown account or change the username before launch.
- **Discussion categories are created in the UI; the script handles the rest.** GitHub has no public API for categories, so the three categories (Show your workflow, Skill requests, Tool setups) were created in the web UI. `tools/setup-github.ts` enables Discussions, seeds a welcome discussion per existing category, creates one `General` welcome post, and reports missing categories for manual creation. Idempotent: existing welcome discussions are skipped.
- **CLI lives in `cli/` as an unpublished package named `pmm-commons`.** It downloads the item zip from the site (or a local downloads folder via `--source`), unzips with fflate, and for chat tools prints the entry body. Not on npm yet; npx works only after Nathan publishes.
- **Founding contributors are config-driven.** `site/src/data/founding-contributors.yaml` holds handles (empty placeholder); the contributors page adds a "Founding contributor" badge and top-line credit once handles are added.
- **Launch assets live under `docs/launch/`** and mark Nathan-only steps with **[Nathan]**. No outreach was sent and no public post was published.
- **GitHub Pages project site is served under `/pmm-commons/`.** `astro.config.mjs` takes `BASE_PATH` (default `/`) and `SITE_ORIGIN`; `SITE_URL` drives feed links; `site/src/data/site.ts` exposes `withBase()` used by every internal link, zip URL, feed link, and Pagefind path. `deploy.yml` sets `SITE_ORIGIN=https://uncnate86.github.io`, `SITE_URL=https://uncnate86.github.io/pmm-commons`, `BASE_PATH=/pmm-commons/`.
- **Discussion categories cannot be created through GitHub's public API.** `createDiscussionCategory` is not in the GraphQL Mutation type. `tools/setup-github.ts` enables Discussions via REST, reports missing categories that need manual creation in the UI, seeds welcome discussions for categories that exist, and creates one `General` welcome discussion. Three categories exist (Show your workflow, Skill requests, Tool setups); Office hours was dropped at Nathan's request, and monthly teardowns now post under Show your workflow.
- **GitHub Actions versions bumped to current majors** (`checkout@v7`, `setup-node@v7`, `upload-artifact@v7`, `configure-pages@v6`, `upload-pages-artifact@v5`, `deploy-pages@v5`) to clear the Node 20 deprecation annotations.

## Prepopulation from open-source repos (2026-12-19)

Twenty skills were adapted from MIT-licensed public repos and added under `skills/`, bringing the library to 30 items (28 skills, 1 workflow, 1 stack):

| Item | Source repo | Upstream copyright | Jobs covered |
|---|---|---|---|
| `icp-and-buyer-personas` | `mia-ppp/PMM-Skills` | Corey Haines, Unhashed | icp-persona |
| `pricing-strategy` | `mia-ppp/PMM-Skills` | Corey Haines, Unhashed | pricing-packaging |
| `launch-readiness-check` | `mia-ppp/PMM-Skills` | Corey Haines, Unhashed | gtm-launch |
| `objection-intelligence` | `mia-ppp/PMM-Skills` | Corey Haines, Unhashed | sales-enablement |
| `competitor-profiling` | `mia-ppp/PMM-Skills` | Corey Haines, Unhashed | competitive-intel |
| `launch-strategy` | `mia-ppp/PMM-Skills` | Corey Haines, Unhashed | gtm-launch |
| `product-communications` | `mia-ppp/PMM-Skills` | Corey Haines, Unhashed | content-production, analyst-relations |
| `output-quality-check` | `mia-ppp/PMM-Skills` | Corey Haines, Unhashed | ai-ops |
| `pmm-metrics` | `stefanoskarakasis/Product-Marketing-Skills` | Stefanos Karakasis | measurement-reporting |
| `customer-stories` | `stefanoskarakasis/Product-Marketing-Skills` | Stefanos Karakasis | content-production |
| `message-house` | `stefanoskarakasis/Product-Marketing-Skills` | Stefanos Karakasis | positioning-messaging |
| `discovery-call-prep` | `stefanoskarakasis/Product-Marketing-Skills` | Stefanos Karakasis | sales-enablement |
| `voice-of-customer-synthesis` | `adam-lagerhausen/b2b-marketing-skills` | Adam Lagerhausen | customer-research |
| `ai-pmm-reviewer` | `adam-lagerhausen/b2b-marketing-skills` | Adam Lagerhausen | ai-ops, content-production |
| `category-point-of-view` | `adam-lagerhausen/b2b-marketing-skills` | Adam Lagerhausen | positioning-messaging, content-production |
| `sales-narrative-deck` | `adam-lagerhausen/b2b-marketing-skills` | Adam Lagerhausen | sales-enablement |
| `upgrade-conversion` | `mia-ppp/PMM-Skills` | Corey Haines, Unhashed | pricing-packaging |
| `market-entry-brief` | `mia-ppp/PMM-Skills` | Corey Haines, Unhashed | gtm-launch, icp-persona |
| `partner-marketing` | `mia-ppp/PMM-Skills` | Corey Haines, Unhashed | content-production, gtm-launch |
| `experiment-doc` | `stefanoskarakasis/Product-Marketing-Skills` | Stefanos Karakasis | measurement-reporting |

Each adapted item was rewritten into the pmm-commons format (meta.yaml, README, examples input/output, eval), scored 100/100 by the static grader, and set to `graded`. Upstream credits and MIT notices live in `THIRD_PARTY_NOTICES.md`.

## Repo setup (live)

- Repo: https://github.com/uncnate86/pmm-commons (public, default branch `main`, topics: product-marketing, ai-agents, agent-skills, workflows, competitive-intelligence, launch; homepage points at the Pages site).
- Site: https://uncnate86.github.io/pmm-commons/ — GitHub Pages with Source = GitHub Actions. Verified 200 on `/`, `/library`, `/library/positioning-canvas`, `/feed.xml`, `/downloads/positioning-canvas.zip`, `/pagefind/pagefind-ui.js`, `/search/`.
- Discussions: enabled with three categories (Show your workflow, Skill requests, Tool setups) and a welcome discussion in each, plus the General welcome post (https://github.com/uncnate86/pmm-commons/discussions/1).
- PR grading verified on throwaway PR #2 (`grade` and `validate` both SUCCESS; sticky grader comment posted with `positioning-canvas 100/100`); PR closed and branch deleted.
- Remaining Nathan steps: see `docs/launch/launch-checklist.md` sections A and C–D (Buttondown, CLI publish, D3/D4/D5/D6 review, founding contributors, public posts).

## Phase log

### Phase 1: Repo skeleton and schema

Built:
- `package.json`, `tsconfig.json`, `.gitignore`; deps: `zod`, `yaml`, `tsx`, `typescript`, `@types/node`.
- `taxonomy.yaml`, `REVIEWERS.yaml`, `LICENSE`, `README.md`, `CONTRIBUTING.md`, `GOVERNANCE.md`, `CODE_OF_CONDUCT.md`.
- `site/src/content/schema.ts` (Zod schema, enums, required files per type).
- `tools/validate.ts` (CLI + exported functions: schema, id rules, duplicates, required files, status evidence, safety scans, link check).
- Templates: `templates/company-context.md`, `templates/skill/`, `templates/workflow/`, `templates/stack/`.
- `.github/workflows/validate.yml`, `.github/PULL_REQUEST_TEMPLATE.md`, `.github/CODEOWNERS`.
- `tests/validate.test.ts` (37 tests).

Verified:
- `npm run validate` → "Validated 0 items and 3 templates. No errors."
- `npm test` → 37 pass, 0 fail.
- `npm run typecheck` → clean.
- `npm audit --omit=dev` → 0 vulnerabilities.
- Broken fixture under `--root`: schema error and peer-tested-with-no-reviews error both exit 1 with readable messages.

### Phase 2: Seed content

Built:
- `tools/grade.ts` with the 8 rubric checks, `--all`, `--min`, `--json`, `--no-llm`, and the optional LLM safety veto.
- `tools/new.ts` scaffolder.
- 10 seed items (8 skills, 1 workflow, 1 stack), each with `README.md`, `examples/input.md`, `examples/output.md`, `evals/eval-01.md`:
  - Skills: `competitive-teardown`, `positioning-canvas`, `launch-brief`, `messaging-house-check`, `win-loss-synthesizer`, `battlecard-refresh`, `release-notes-to-customer-update`, `analyst-briefing-prep`.
  - Workflow: `launch-in-a-box` (depends on `positioning-canvas`, `launch-brief`, `messaging-house-check`).
  - Stack: `competitive-intel-autopilot`.
- All seed items graded 100/100 by the static grader and set to `status: graded` with `grader_score: 100`.

Verified:
- `npm run validate` → 10 items + 3 templates, no errors.
- `npm run grade -- --all --no-llm` → 10 items scored at or above 80/100.
- `npm test` → 37 pass.

### Phase 3: Website v1

Built:
- `astro.config.mjs`, `site/src/lib/content.ts` (build-time loader), `site/src/data/site.ts`, `site/src/data/tools.yaml`, `site/src/layouts/Base.astro`, `site/src/styles/global.css`, `site/src/components/ItemCard.astro`.
- Pages: `/`, `/library`, `/library/[id]`, `/workflows`, `/contributors`, `/contributors/[github]`, `/contribute`, `/quality`, `/start`, `/search`.
- Install sections per item (Claude, Codex/Hermes, ChatGPT copy-prompt, CLI), zip download, GitHub view/edit links, changelog, reviews.
- Library filters (type, job, role, tool, status, search text) with query-param mirroring; default hides draft/deprecated; core browse works with JS disabled.
- Workflow step diagrams from `depends_on`.
- `tools/build-zips.ts` (fflate) writing `site/public/downloads/<id>.zip`; `npm run build` runs zips → Astro build → Pagefind index.
- `.github/workflows/deploy.yml` (GitHub Pages), `.github/ISSUE_TEMPLATE/{submit-skill,skill-request,bug,review}.yml`, `tools/issue-to-pr.ts`, `.github/workflows/issue-to-pr.yml`.
- `tests/issue-to-pr.test.ts` (4 tests).

Verified:
- `npm run build` → 19 pages built; Pagefind indexed 19 pages; 10 zips generated.
- `npm test` → 41 pass, 0 fail (at end of Phase 3).
- `npm run typecheck` → clean.
- `npm run validate` → 10 items + 3 templates, no errors.
- Preview checked in browser: home, `/library?job=competitive-intel` (DOM shows 3 matching cards, others hidden), `/library/positioning-canvas` (install sections, links, download).
- Clean clone (`git clone` → `npm ci` → `npm run build`): 10 zips generated, 19 pages built, Pagefind indexed 19 pages, validate passed, 41 tests passed.

Not verified:
- Lighthouse score (no Lighthouse run in this environment).
- Live GitHub Actions runs (no remote).
- Issue-to-PR action end to end (unit-tested parser and folder creation only).

### Phase 4: Community loop

Built:
- `.github/workflows/grade.yml` + `tools/pr-comment.ts`: grades changed item folders on a PR, writes a markdown report, posts or updates one sticky PR comment; fork PRs get the report as a workflow artifact.
- `site/src/lib/feed.ts`, `site/src/pages/feed.xml.ts`, Base layout RSS discovery link and footer link: static `/feed.xml` of public items.
- Buttondown embed form on `/` driven by `SITE.newsletter.buttondownUsername` (placeholder `pmm-commons`).
- `tools/setup-github.ts` + `.github/workflows/setup-github.yml`: enable Discussions, seed one welcome discussion per existing category, and report missing categories for manual creation; `--dry-run` support.
- `cli/` package (`pmm-commons` bin): `add <id> --tool claude|codex|hermes|chatgpt|gemini|generic`, `--dir`, `--source`, `--force`; CLI details updated in `site/src/data/tools.yaml` and item pages.
- `site/src/data/founding-contributors.yaml` and "Founding contributor" badges on contributors pages.
- Tests: `tests/pr-comment.test.ts`, `tests/feed.test.ts`, `tests/setup-github.test.ts`.

Verified:
- `npm test` → 51 pass, 0 fail.
- `npm run typecheck` → clean.
- `npm run validate` → 10 items + 3 templates, no errors.
- `npm run build` → 19 pages, Pagefind indexed 19 pages, 10 zips; `/feed.xml` parses with Python XML parser (10 items, valid links/guid/pubDate).
- `tools/pr-comment.ts --dirs skills/positioning-canvas,README.md --no-llm` → writes report with 100/100 score and per-check rows; `--base origin/main` tested on a temporary branch in a scratch clone (one modified item graded).
- CLI tested locally against `site/public/downloads`: `add positioning-canvas --tool claude --dir <scratch>` installed 6 files; `--tool chatgpt` printed the prompt body; invalid id exits 1 with readable error.
- `tools/setup-github.ts --dry-run` → prints enable + 3 categories + 3 welcome discussions.
- Home page HTML contains the Buttondown embed action and `/feed.xml` link.

Not verified:
- Posting a real PR comment on GitHub and the sticky-comment update path (needs a remote PR).
- Live Discussions setup (needs a remote repo with Discussions write token).
- Live Buttondown subscription (account does not exist; username is a placeholder).
- Publishing `pmm-commons` to npm so bare `npx pmm-commons` works.
- Lighthouse.

### Phase 5: Launch

Built (drafts and tooling; nothing sent or published):
- `docs/launch/launch-checklist.md`: ordered pre-launch, remote verification, founding contributor, launch day, and 90-day steps; Nathan-only items marked.
- `docs/launch/linkedin-launch-post.md`: launch post draft in Nathan's voice (1,599 characters, 65-character hook, links in first comment, no URLs in body), grounded in the repo's real first-release contents and Nathan's verified tool history.
- `docs/launch/community-posts.md`: PMA community post, short Slack posts for product marketing and competitive intel/RevOps rooms, founding contributor DM/email invite, follow-up steps.
- `docs/launch/monthly-teardown.md`: cadence, episode 1 plan (Launch in a Box), run of show, before/after checklists, written outline, first three episode candidates.
- `docs/launch/metrics.md` and `tools/metrics.ts` (+ `tests/metrics.test.ts`): baseline metrics at build time, `npm run metrics`, optional `--stars` via `gh api`, 90-day targets.
- `site/src/data/founding-contributors.yaml` ready to credit founding contributors on `/contributors`.

Verified:
- `npm run metrics` → 10 items (8 skill, 1 workflow, 1 stack), 10 graded, 0 approved, 1 contributor; star and subscriber counts correctly reported as unmeasured/unavailable.
- LinkedIn draft body measured: 1,599 characters, hook 65 characters, no URL in body.
- `npm test` → 51 pass, 0 fail (after `tests/metrics.test.ts`).

Not done (needs Nathan):
- Recruiting 5–10 founding contributors (message drafted, not sent).
- Publishing the LinkedIn post and PMA/Slack posts.
- Creating the GitHub repo/org, pushing, enabling Pages, running the Discussions setup workflow, creating the Buttondown account, publishing the CLI.
- Booking or recording the first monthly teardown.
- Success metrics are targets only; no post-launch numbers exist.

## Clean-clone verification

Cloned the local repo into `~/.hermes/cache/scratch/pmm-clean-clone`, ran `npm ci`, `npm run build`, `npm run validate`, `npm test`: 10 zips, 19 pages, Pagefind indexed 19 pages, validation clean, 41 tests passed.
