# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

pmm-commons is a public library of AI workflows for product marketers. Content is folders of plain files; a build step turns them into a static Astro site, downloadable zips, and prompt packs. There is no database, login, or backend.

## Commands

```bash
npm ci
npm run validate                  # schema, required files, ids, status evidence, secret/PII scan
npm run validate -- --links       # also checks URLs over the network; CI runs this
npm test
npm run typecheck                 # skips .astro files and site/src/lib/{content,plays}.ts; `npm run build` exercises those
npm run grade -- skills/<id>      # one item with per-criterion notes; pass mark 80
npm run grade -- --all --no-llm   # what deploy.yml runs
npm run new -- <skill|workflow|stack> <id>
npm run dev
npm run build                     # zips -> astro build -> Pagefind index, output in site/dist/
```

Single test file, or tests matching a name:

```bash
node --import tsx --test tests/bundles.test.ts
node --import tsx --test --test-name-pattern="bundle notices" tests/bundles.test.ts
```

`npm run dev` does not generate item zips or the search index. Run `npm run build` first when you work on downloads or `/search`.

A push to `main` runs `deploy.yml`, which publishes the live GitHub Pages site.

## Architecture

### Content types

- **Items**: `skills/<id>/`, `workflows/<id>/`, `stacks/<id>/`. Each has an entry file (`SKILL.md`, `WORKFLOW.md`, `STACK.md`), `meta.yaml`, `README.md`, and normally `examples/` and `evals/`. Ids are unique across all three types and equal the folder name.
- **Plays (bundles)**: `bundles/<id>/` holds `bundle.yaml`, `SKILL.md`, and `README.md`. "Play" is the site's word and "bundle" is the code's word for the same thing. A bundle lists existing skills and an optional workflow. It is not an item: it has no `meta.yaml`, and `validate` and `grade` do not check it. `tests/bundles.test.ts` does.

### One schema, several consumers

`site/src/content/schema.ts` is the single Zod schema for `meta.yaml`. `tools/validate.ts`, `tools/grade.ts`, and the site loader `site/src/lib/content.ts` all import it. Job ids come from `taxonomy.yaml` at runtime. The site does not use Astro content collections; `content.ts` reads folders with `node:fs` at build time, so a new item needs no site code change.

### Skill text flows into three outputs

Editing one `SKILL.md` changes all of these:

1. The item page and `<id>.zip` (`tools/build-zips.ts`).
2. Each bundle zip that lists the skill. `tools/bundles.ts` copies the entry file, without frontmatter, to `references/<skill>.md`. It copies only the entry file, plus the shared `skills/positioning-canvas/references/banned-words.md`. Other files in a skill's `references/` folder do not reach bundles.
3. The prompt packs built in the browser on `/plays/<id>`.

`site/src/lib/plays.ts` imports `loadBundles` from `tools/bundles.ts`, so the site and the zips share one bundle loader.

### Launch in a Box is a special case

`/plays/[id]` excludes `launch-in-a-box`. That play has its own page (`site/src/pages/launch-in-a-box.astro`) with a hardcoded skill list and its own prompt builder (`site/src/lib/launch-play.ts`). All other plays use `site/src/lib/play-prompt.ts`. Apply prompt-pack changes to both builders, and skill-list changes to both `bundle.yaml` and the page.

### Company context

Items with `context_file: true` must tell the agent to read `company-context.md`; the grader checks for this. The `/company-context` builder stores its draft in `localStorage` under `pmm-company-context-v1`, and both play pages read that key. No data leaves the browser.

### Base path

Production is served under `/pmm-commons/`; local dev is served at `/`. Wrap every internal link, zip URL, and asset path in `withBase()` from `site/src/data/site.ts`. An unwrapped path works locally and breaks in production.

### CLI

`cli/` is a separate plain-JS package, not published to npm. It downloads zips from the live site. Pass `--source` to test against a local downloads folder such as `site/public/downloads`.

## Rules that are easy to break

- **Status needs evidence in the same PR.** `graded` needs `grader_score` of 80 or more; `peer-tested` needs two passing reviews from distinct handles in `REVIEWERS.yaml`; `approved` needs both plus a maintainer in `approved_by`. `validate` trusts the recorded `grader_score` and does not recompute it, so run `grade` after editing an item. Never write a review for an item nobody ran on a real case.
- **Grader limits:** the entry file must be 6,000 characters or fewer, each step needs a "Done when ..." criterion, and filler words lose points. See `tools/grade.ts`.
- **Adapted content needs attribution in several places:** `license` and `credit` in `meta.yaml`, `ATTRIBUTION.md` in the item folder, a source line in the item `README.md`, and an entry in the root `THIRD_PARTY_NOTICES.md`. `credit` must contain `Adapted from <owner/repo> (MIT)`, and the repo must be in `SOURCE_NOTICES` in `tools/attribution.ts`. Otherwise the bundle notice silently omits it.
- **Examples and evals use fictional or public data only.** `validate` rejects emails and phone numbers under `examples/`.
- **Employer boundary:** this is a personal side project. Do not name the maintainer's employer or use its material in items, author lines, or launch drafts (decision D4 in `implementation-notes.md`).

## Release and notes

- A release changes the version in `package.json`, `package-lock.json`, `cli/package.json`, and the `VERSION` constant in `cli/bin/pmm-commons.mjs`. It also adds `docs/launch/release-notes-v<version>.md`.
- When you add a play, update the play count and list in `README.md` and the count in `docs/launch/launch-checklist.md`.
- Log design decisions and plan deviations in `implementation-notes.md` under `## Deviations`. Read that section before you change an unusual design choice.
