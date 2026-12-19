# Release Update Kit — one-install bundle

One folder, one install. This bundle carries the product communications, release-notes-to-customer-update, and AI PMM review instructions so an agent can turn release notes into a customer update without installing three separate items.

## Install once

1. Download `release-update-kit-bundle.zip`.
2. Unzip it into your agent's skills folder:

   ```bash
   unzip release-update-kit-bundle.zip -d ~/.claude/skills/
   ```

   That creates `~/.claude/skills/release-update-kit/`. For Codex, Hermes, or another Agent Skills tool, unzip into that agent's skills directory.

## What is inside

- `SKILL.md` — entry skill with steps and two human checkpoints.
- `references/product-communications.md` — audience, messages, channels, approvals.
- `references/release-notes-to-customer-update.md` — channel-ready customer update rules.
- `references/ai-pmm-reviewer.md` — scorecard, issues, rewrite.
- `references/banned-words.md` — shared plain-language list.

## Credits

Third-party adaptations in this bundle are credited in `THIRD_PARTY_NOTICES.md` inside the bundle.

## Source

- Play page: https://uncnate86.github.io/pmm-commons/plays/release-update-kit
- Repo: https://github.com/uncnate86/pmm-commons
