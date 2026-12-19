# pmm-commons CLI

Install a pmm-commons item or one-install play into your agent from the command line.

```bash
npx pmm-commons add positioning-canvas --tool claude
npx pmm-commons add launch-in-a-box --tool codex --dir ./skills
npx pmm-commons add competitive-teardown --tool chatgpt
npx pmm-commons add-play launch-in-a-box --tool claude
npx pmm-commons add-play pricing-sprint --tool hermes
```

`add-play` downloads `<play>-bundle.zip` and installs one folder containing `SKILL.md` and its `references/`. It supports `claude`, `codex`, and `hermes`; for ChatGPT or Gemini, use the play page prompt pack.

## Options

| Option | What it does |
|---|---|
| `--tool <name>` | `claude` (`~/.claude/skills/<id>/`), `codex` (`~/.codex/skills/<id>/`), `hermes` (`~/.hermes/skills/<id>/`), or `chatgpt` / `gemini` / `generic` to print the prompt body |
| `--dir <path>` | Install into this folder instead of the tool default |
| `--source <url\|dir>` | Where to read `<id>.zip` from. Defaults to the site's `/downloads` folder; point at a local checkout's `site/public/downloads` before the site is deployed |
| `--force` | Overwrite an existing item folder |

## Before publishing to npm

The package is not on npm yet. Until Nathan publishes it (`npm publish` from `cli/` after `npm install`), run it from the repo:

```bash
node cli/bin/pmm-commons.mjs add positioning-canvas --tool claude --source site/public/downloads --dir /tmp/skills-test
```

Or from anywhere in a checkout:

```bash
npm run cli -- add positioning-canvas --tool claude --source site/public/downloads --dir /tmp/skills-test
```

## Publishing checklist

1. Confirm the `pmm-commons` npm name is free (`npm view pmm-commons`).
2. Update `version` in `cli/package.json`.
3. Run `cd cli && npm install && npm pack --dry-run` to inspect the tarball.
4. Run `npm publish --access public`.
5. Update the CLI note in `site/src/data/tools.yaml` to drop the "not on npm yet" caveat.
