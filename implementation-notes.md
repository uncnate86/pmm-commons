# implementation-notes.md

Plan: `.hermes/plans/2026-12-19_075210-pmm-workflow-commons.md`
Repo: `~/Documents/GitHub/pmm-commons` (local git only; nothing pushed, no GitHub repo created yet)

## Status

- Phase 0: open decisions answered with placeholders (below).
- Phase 1: built and verified.
- Phase 2: not started.
- Phase 3: not started.
- Phase 4: not started.
- Phase 5: not started.

## Placeholder answers for open decisions

| ID | Decision | Placeholder | How to change |
|---|---|---|---|
| D1 | Name and domain | `pmm-commons`; domain not registered | Rename repo, package.json name, docs |
| D2 | Owner account | Personal `uncnate86` | Transfer repo to an org later (GitHub redirects old URLs) |
| D3 | Content license | MIT for code; content defaults to `CC-BY-4.0` | Change schema `LICENSES` default and template metas |
| D4 | Lane and employer boundary | Personal side project; Sinch not named in author lines in seed content; no Sinch-confidential material | Edit author entries and examples before launch |
| D5 | Adjacent roles at launch | `roles` field supports all roles from day one; messaging PMM-first | Copy on home page and README |
| D6 | Relationship to agentic-pmm.ai | Not contacted yet; no copied content | Nathan to reach out before launch |

## Deviations

- **Added two optional `meta.yaml` fields, `grader_score` and `approved_by`.** The plan's schema has no field to carry the evidence for `graded` and `approved` statuses, so `validate.ts` could not reject unsupported status claims without them. `grader_score` is a 0–100 integer; `approved_by` is a list of GitHub handles from `maintainers` in `REVIEWERS.yaml`.
- **`REVIEWERS.yaml` has two lists, `reviewers` and `maintainers`.** The plan names the file for peer-review handles; `approved` also needs a maintainer sign-off, so `maintainers` was added in the same file. The maintainer list doubles as the CODEOWNERS owner.
- **`validate.ts` also checks type-vs-folder and `depends_on` targets.** Not named in Phase 1 acceptance, but cheap and prevents dangling workflow dependencies.
- **Link checking is opt-in locally (`npm run validate -- --links`) and runs in CI as its own step.** Keeps local validation offline-safe.
- **Zod pinned to `^4.6.7`, not 3.x.** The 3.x line has a high-severity advisory (GHSA-mrhx-c7xc-m3w5); the schema code works unchanged on Zod 4.
- **Templates are validated in a relaxed mode.** Template folders (`templates/skill/` etc.) keep placeholder ids (`skill-template`, ...) that do not match their folder names, so the folder-name-equals-id rule is skipped for templates only. Required files, schema, and safety checks still run on them.
- **`GOVERNANCE.md` says approved items still appear in default browse.** The plan hides only `draft` and `deprecated`; I followed the plan.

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

### Phase 2: Seed content

Not started.

### Phase 3: Website v1

Not started.

### Phase 4: Community loop

Not started.

### Phase 5: Launch

Not started (needs Nathan; also blocked on no-remote rule).
