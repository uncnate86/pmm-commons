# Pricing Sprint — one-install bundle

One folder, one install. This bundle carries the pricing strategy, upgrade conversion, and experiment doc instructions so an agent can go from pricing question to tested plan without installing three separate items.

## Install once

1. Download `pricing-sprint-bundle.zip`.
2. Unzip it into your agent's skills folder:

   ```bash
   unzip pricing-sprint-bundle.zip -d ~/.claude/skills/
   ```

   That creates `~/.claude/skills/pricing-sprint/`. For Codex, Hermes, or another Agent Skills tool, unzip into that agent's skills directory.

## What is inside

- `SKILL.md` — entry skill with steps and two human checkpoints.
- `references/pricing-strategy.md` — value metric, tiers, price range, validation.
- `references/upgrade-conversion.md` — in-product upgrade screen and copy rules.
- `references/experiment-doc.md` — rigor score, sample size, and stop rules.
- `references/banned-words.md` — shared plain-language list.

## Credits

Third-party adaptations in this bundle are credited in `THIRD_PARTY_NOTICES.md` inside the bundle.

## Source

- Play page: https://uncnate86.github.io/pmm-commons/plays/pricing-sprint
- Repo: https://github.com/uncnate86/pmm-commons
