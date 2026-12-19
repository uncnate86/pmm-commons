# pmm-commons v1.8.0

## What's new

- **Company context builder:** https://uncnate86.github.io/pmm-commons/company-context
  - Fill in product, ICP, three competitor rows, voice and proof, and positioning once.
  - Builds a filled `company-context.md` with copy and download buttons; drafts save in the browser only.
  - Linked from Start here, play pages, plays catalog, and every context-file item page.
- **Item pages now show "Used in plays"** with links to the play and its bundle.
- **CLI: `add-play <play>`** installs one `<play>-bundle.zip` into `claude`, `codex`, or `hermes`:
  - `node cli/bin/pmm-commons.mjs add-play launch-in-a-box --tool claude`
  - Default download source now points at https://uncnate86.github.io/pmm-commons/downloads; CLI version 1.8.0.
- 62 tests pass; 30 items validate; 50 pages built.

## Links

- Company context builder: https://uncnate86.github.io/pmm-commons/company-context
- Plays: https://uncnate86.github.io/pmm-commons/plays
- Repo: https://github.com/uncnate86/pmm-commons
