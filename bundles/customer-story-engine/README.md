# Customer Story Engine — one-install bundle

One folder, one install. This bundle carries the voice-of-customer synthesis, customer story, and AI PMM review instructions so an agent can turn notes into a review-ready case study without installing three separate items.

## Install once

1. Download `customer-story-engine-bundle.zip`.
2. Unzip it into your agent's skills folder:

   ```bash
   unzip customer-story-engine-bundle.zip -d ~/.claude/skills/
   ```

   That creates `~/.claude/skills/customer-story-engine/`. For Codex, Hermes, or another Agent Skills tool, unzip into that agent's skills directory.

## What is inside

- `SKILL.md` — entry skill with steps and two human checkpoints.
- `references/voice-of-customer-synthesis.md` — exact language, inferences, and gaps.
- `references/customer-stories.md` — source packet, story blocks, review pack, quality gate.
- `references/ai-pmm-reviewer.md` — scorecard, issues, rewrite.
- `references/banned-words.md` — shared plain-language list.

## Credits

Third-party adaptations in this bundle are credited in `THIRD_PARTY_NOTICES.md` inside the bundle.

## Source

- Play page: https://uncnate86.github.io/pmm-commons/plays/customer-story-engine
- Repo: https://github.com/uncnate86/pmm-commons
