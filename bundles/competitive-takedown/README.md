# Competitive Takedown — one-install bundle

One folder, one install. This bundle carries the competitor profiling, teardown, and battlecard refresh instructions so an agent can run the sequence without installing three separate items.

## Install once

1. Download `competitive-takedown-bundle.zip`.
2. Unzip it into your agent's skills folder:

   ```bash
   unzip competitive-takedown-bundle.zip -d ~/.claude/skills/
   ```

   That creates `~/.claude/skills/competitive-takedown/`. For Codex, Hermes, or another Agent Skills tool, unzip into that agent's skills directory.

## What is inside

- `SKILL.md` — entry skill with steps and two human checkpoints.
- `references/competitor-profiling.md` — sourced profile and change register rules.
- `references/competitive-teardown.md` — evidence log, claims, and implications.
- `references/battlecard-refresh.md` — dated battlecard refresh rules.
- `references/banned-words.md` — shared plain-language list.

## Credits

Third-party adaptations in this bundle are credited in `THIRD_PARTY_NOTICES.md` inside the bundle.

## Source

- Play page: https://uncnate86.github.io/pmm-commons/plays/competitive-takedown
- Repo: https://github.com/uncnate86/pmm-commons
