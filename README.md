# pmm-commons

The open-source workbench for product marketers: tested AI workflows you can fork, run in any agent, and improve in public.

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
| `npm test` | Unit tests for every validation rule |
| `npm run typecheck` | TypeScript check |
| `npm run new -- <skill\|workflow\|stack> <id>` | Scaffold a new item from `templates/` |
| `npm run grade -- <item-dir>` | Static grader (added in Phase 2) |

## Layout

```
taxonomy.yaml        job taxonomy read by the schema
REVIEWERS.yaml       handles allowed to log reviews and sign off approvals
templates/           starter folders and company-context.md
skills/              skill items
workflows/           workflow items
stacks/              stack recipes
tools/               validate.ts, grade.ts, new.ts
site/                Astro website and content schema
```

## License

Code is MIT (see [`LICENSE`](LICENSE)). Item content defaults to CC BY 4.0 unless the item says otherwise.
