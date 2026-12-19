# Category Narrative Sprint — one-install bundle

One folder, one install. This bundle carries the category point of view, message house, and output quality check instructions so an agent can build and audit a category narrative without installing three separate items.

## Install once

1. Download `category-narrative-sprint-bundle.zip`.
2. Unzip it into your agent's skills folder:

   ```bash
   unzip category-narrative-sprint-bundle.zip -d ~/.claude/skills/
   ```

   That creates `~/.claude/skills/category-narrative-sprint/`. For Codex, Hermes, or another Agent Skills tool, unzip into that agent's skills directory.

## What is inside

- `SKILL.md` — entry skill with steps and two human checkpoints.
- `references/category-point-of-view.md` — problem, shift, label audit, narrative, pressure tests.
- `references/message-house.md` — roof, pillars, word limits, gaps.
- `references/output-quality-check.md` — PASS, FAIL, UNVERIFIABLE audit rows.
- `references/banned-words.md` — shared plain-language list.

## Credits

Third-party adaptations in this bundle are credited in `THIRD_PARTY_NOTICES.md` inside the bundle.

## Source

- Play page: https://uncnate86.github.io/pmm-commons/plays/category-narrative-sprint
- Repo: https://github.com/uncnate86/pmm-commons
