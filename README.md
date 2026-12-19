# pmm-commons

Launch-ready PMM workflows you can run in any agent, fork, and improve in public.

**Run Launch in a Box:** https://uncnate86.github.io/pmm-commons/launch-in-a-box — answer three questions, get a filled prompt pack for Claude, Codex, Hermes, ChatGPT, or Gemini. One-install bundle: https://uncnate86.github.io/pmm-commons/downloads/launch-in-a-box-bundle.zip

**Plays:** https://uncnate86.github.io/pmm-commons/plays — thirteen one-install plays covering every skill in the library: Launch in a Box, Positioning Sprint, Competitive Takedown, Enablement Refresh, Win/Loss to Action, Pricing Sprint, Market Entry Sprint, Customer Story Engine, Pre-Launch Audit, Analyst Briefing Kit, Release Update Kit, Category Narrative Sprint, Partner Go-to-Market Play. Each has a run-it-now prompt pack and a bundle; prompt packs can include the saved company context from the builder.

**Company context builder:** https://uncnate86.github.io/pmm-commons/company-context — fill in product, ICP, competitors, voice, proof, and positioning once; download `company-context.md` for every skill and play.

**Public proof run:** https://uncnate86.github.io/pmm-commons/proof/launch-in-a-box — one prompt across Claude Code, Codex CLI, and Hermes Agent, with raw outputs and a public rubric.

Live site: https://uncnate86.github.io/pmm-commons/ · Repo: https://github.com/uncnate86/pmm-commons

Items adapted from other open-source repos keep their MIT license, a `credit` line in `meta.yaml`, an `ATTRIBUTION.md` inside the item folder, and a source line in `README.md`; bundle zips include a generated `THIRD_PARTY_NOTICES.md`. See `THIRD_PARTY_NOTICES.md` at the repo root.

Every contribution is a folder of plain files in this repo. A build step turns those folders into the website, and CI checks every pull request. No database, no login, no backend.

## What lives here

| Type | What it is | Entry file |
|---|---|---|
| **Skill** | One job, one agent instruction file | `SKILL.md` |
| **Workflow** | Ordered steps that chain skills and human checkpoints | `WORKFLOW.md` |
| **Stack** | A tool setup recipe (for example, RSS + agent + weekly brief) | `STACK.md` |

Items live in `skills/<id>/`, `workflows/<id>/`, and `stacks/<id>/`. Each folder holds its entry file, `meta.yaml`, `README.md`, and optional `examples/` and `evals/`.

## Install an item

Pick the folder for your agent:

- **Claude:** copy the folder to `~/.claude/skills/<id>/`.
- **Codex / Hermes / other Agent Skills agents:** copy the folder to that agent's skills directory.
- **ChatGPT / Gemini / any chat tool:** open the item page, press "Copy prompt", paste the contents of the entry file.
- **Zip:** download the folder from the site or use "Download zip" on GitHub.

Items with `context_file: true` read `company-context.md` first. Copy [`templates/company-context.md`](templates/company-context.md), fill it in once, and keep it next to your working project.

## Quality ladder

`draft` → `graded` (grader score 80+) → `peer-tested` (two passing reviews from listed reviewers) → `approved` (graded, peer-tested, one maintainer sign-off). `deprecated` items stay for history and are hidden from default browse.

Status changes only through a pull request, and `npm run validate` rejects a status that its evidence does not support. See [`GOVERNANCE.md`](GOVERNANCE.md).

## Contribute

Read [`CONTRIBUTING.md`](CONTRIBUTING.md). The short version:

```bash
npm ci
npm run new -- skill my-skill-id
npm run validate
npm test
```

Then open a pull request. The PR template lists what reviewers check.

## Repo commands

| Command | What it does |
|---|---|
| `npm run validate` | Schema, required files, ids, status evidence, and safety checks |
| `npm run validate -- --links` | The above plus a link check on URLs in item markdown |
| `npm test` | Unit tests for validation, grading, and issue-form parsing |
| `npm run typecheck` | TypeScript check |
| `npm run grade -- --all` | Static grader for every item (pass mark 80/100) |
| `npm run grade -- skills/<id>` | Grade one item with per-criterion notes |
| `npm run new -- <skill\|workflow\|stack> <id>` | Scaffold a new item from `templates/` |
| `npm run metrics` | Items, statuses, contributors, and progress against 90-day launch targets |
| `npm run cli -- add <id> --tool claude` | Run the install CLI from this checkout (needs `--source` before the site is live) |
| `npm run build` | Generate item zips, build the Astro site, and build the Pagefind index |
| `npm run dev` | Local dev server for the website |
| `npm run preview` | Serve the built site locally |

## Website

The Astro site lives in `site/` but builds from the repo root. `npm run build` writes the static site to `site/dist/`.

- Pages: `/`, `/library`, `/library/<id>`, `/workflows`, `/contributors`, `/contributors/<github>`, `/contribute`, `/quality`, `/start`, `/search`.
- Content is read from `skills/`, `workflows/`, and `stacks/` at build time and validated with the same Zod schema CI uses (`site/src/content/schema.ts`).
- Tool install paths live in `site/src/data/tools.yaml`. Repo owner and site constants live in `site/src/data/site.ts` (placeholder owner `uncnate86`, repo `pmm-commons`).
- Item zips are generated into `site/public/downloads/<id>.zip` during the build.
- Search is static via Pagefind. Filters on `/library` use a small vanilla script and mirror to query params (`?job=competitive-intel&role=pmm`).
- `/feed.xml` is an RSS 2.0 feed of public items (drafts and deprecated items excluded).
- Newsletter signup on `/` posts to the Buttondown embed endpoint (username in `site/src/data/site.ts`).
- The install CLI lives in `cli/` (`pmm-commons add <id> --tool claude`); it is not published to npm yet.

Deployment is configured for GitHub Pages in `.github/workflows/deploy.yml`. Change hosting (for example Cloudflare Pages) in that file if you pick a different host.

## Launch and community

- `docs/launch/launch-checklist.md`: ordered steps from local repo to public launch, with the items that need Nathan.
- `docs/launch/linkedin-launch-post.md`, `docs/launch/community-posts.md`: launch and outreach drafts.
- `docs/launch/monthly-teardown.md`: format and episode 1 plan for the monthly workflow teardown.
- `docs/launch/metrics.md`: 90-day targets and how to measure them.
- `site/src/data/founding-contributors.yaml`: handles credited as founding contributors.
- `tools/setup-github.ts`: enables GitHub Discussions and seeds welcome discussions for the three categories once a maintainer creates them in the UI (GitHub has no API for creating categories); also runnable as the "setup discussions" workflow.

## Layout

```
astro.config.mjs     Astro config (srcDir site/src, outDir site/dist)
taxonomy.yaml        job taxonomy read by the schema
REVIEWERS.yaml       handles allowed to log reviews and sign off approvals
templates/           starter folders and company-context.md
skills/              skill items
workflows/           workflow items
stacks/              stack recipes
tools/               validate.ts, grade.ts, new.ts, build-zips.ts, issue-to-pr.ts, pr-comment.ts, setup-github.ts, metrics.ts
cli/                 pmm-commons install CLI (unpublished npm package)
docs/launch/         launch checklist, post drafts, teardown plan, metrics
site/                Astro website, content schema, content loader, pages
```

## License

Code is MIT (see [`LICENSE`](LICENSE)). Item content defaults to CC BY 4.0 unless the item says otherwise.
