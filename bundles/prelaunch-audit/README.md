# Pre-Launch Audit — one-install bundle

One folder, one install. This bundle carries the launch readiness, messaging house check, and AI PMM review instructions so an agent can audit a launch draft before it ships.

## Install once

1. Download `prelaunch-audit-bundle.zip`.
2. Unzip it into your agent's skills folder:

   ```bash
   unzip prelaunch-audit-bundle.zip -d ~/.claude/skills/
   ```

   That creates `~/.claude/skills/prelaunch-audit/`. For Codex, Hermes, or another Agent Skills tool, unzip into that agent's skills directory.

## What is inside

- `SKILL.md` — entry skill with steps and two human checkpoints.
- `references/launch-readiness-check.md` — gate statuses, blockers, and go/no-go.
- `references/messaging-house-check.md` — verdict, claim map, scorecard, rewrite.
- `references/ai-pmm-reviewer.md` — ten-area review, issues, rewrite.
- `references/banned-words.md` — shared plain-language list.

## Credits

Third-party adaptations in this bundle are credited in `THIRD_PARTY_NOTICES.md` inside the bundle.

## Source

- Play page: https://uncnate86.github.io/pmm-commons/plays/prelaunch-audit
- Repo: https://github.com/uncnate86/pmm-commons
