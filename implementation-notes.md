# implementation-notes.md

Plan: `.hermes/plans/2026-12-19_075210-pmm-workflow-commons.md`
Repo: `~/Documents/GitHub/pmm-commons` (local git only; nothing pushed, no GitHub repo created yet)

## Status

- Phase 0: open decisions answered with placeholders (below).
- Phase 1: built and verified.
- Phase 2: built and verified.
- Phase 3: built and verified locally; GitHub Pages deploy and the issue-to-PR workflow cannot run until a remote exists.
- Phase 4: not started.
- Phase 5: not started (needs Nathan; blocked on no-remote rule and recruiting).

## Placeholder answers for open decisions

| ID | Decision | Placeholder | How to change |
|---|---|---|---|
| D1 | Name and domain | `pmm-commons`; domain not registered | Rename repo, package.json name, docs, `site/src/data/site.ts` |
| D2 | Owner account | Personal `uncnate86` | Transfer repo to an org later (GitHub redirects old URLs) |
| D3 | Content license | MIT for code; content defaults to `CC-BY-4.0` | Change schema `LICENSES` default and template metas |
| D4 | Lane and employer boundary | Personal side project; Sinch not named in author lines or seed content; no Sinch-confidential material | Edit author entries and examples before launch |
| D5 | Adjacent roles at launch | `roles` field supports all roles from day one; messaging PMM-first | Copy on home page and README |
| D6 | Relationship to agentic-pmm.ai | Not contacted yet; no copied content | Nathan to reach out before launch |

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
- Install sections per item (Claude, Codex/Hermes, ChatGPT copy-prompt, CLI placeholder), zip download, GitHub view/edit links, changelog, reviews.
- Library filters (type, job, role, tool, status, search text) with query-param mirroring; default hides draft/deprecated; core browse works with JS disabled.
- Workflow step diagrams from `depends_on`.
- `tools/build-zips.ts` (fflate) writing `site/public/downloads/<id>.zip`; `npm run build` runs zips → Astro build → Pagefind index.
- `.github/workflows/deploy.yml` (GitHub Pages), `.github/ISSUE_TEMPLATE/{submit-skill,skill-request,bug,review}.yml`, `tools/issue-to-pr.ts`, `.github/workflows/issue-to-pr.yml`.
- `tests/issue-to-pr.test.ts` (4 tests).

Verified:
- `npm run build` → 19 pages built; Pagefind indexed 19 pages (1,318 words); 10 zips generated.
- `npm test` → 41 pass, 0 fail.
- `npm run typecheck` → clean.
- `npm run validate` → 10 items + 3 templates, no errors.
- Preview checked in browser: home, `/library?job=competitive-intel` (DOM shows 3 matching cards, others hidden), `/library/positioning-canvas` (install sections, links, download).
- Clean-clone build: see "Clean-clone verification" below.

Not yet verified:
- Lighthouse score (no Lighthouse run in this environment).
- GitHub Actions workflows (no remote yet).
- Issue-to-PR action end to end (unit-tested parser and folder creation only).

### Phase 4: Community loop

Not started.

### Phase 5: Launch

Not started (needs Nathan; also blocked on no-remote rule).

## Clean-clone verification

(Recorded after the Phase 3 commit; see next section update if absent.)
