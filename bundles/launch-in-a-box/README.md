# Launch in a Box — one-install bundle

One folder, one install. This bundle carries the Launch in a Box workflow and the three skill instructions it chains, so the agent can run positioning, launch brief, and messaging audit without installing three separate items.

## Install once

1. Download `launch-in-a-box-bundle.zip`.
2. Unzip it into your agent's skills folder:

   ```bash
   unzip launch-in-a-box-bundle.zip -d ~/.claude/skills/
   ```

   That creates `~/.claude/skills/launch-in-a-box/`. For Codex, Hermes, or another Agent Skills tool, unzip into that agent's skills directory instead.
3. Invoke `launch-in-a-box` with your product, launch date, evidence, and proof.

No install? Use the run-it-now page at https://uncnate86.github.io/pmm-commons/launch-in-a-box to generate a copy-ready prompt pack.

## What is inside

- `SKILL.md` — the entry skill with the seven steps and two human checkpoints.
- `references/workflow.md` — the full workflow with gates and output rules.
- `references/positioning-canvas.md` — evidence-backed positioning canvas instructions.
- `references/launch-brief.md` — launch brief instructions and readiness handoff.
- `references/messaging-house-check.md` — claim map, verdict, scorecard, and rewrite instructions.
- `references/banned-words.md` — shared plain-language list.

## Credits

Third-party adaptations in this bundle are credited in `THIRD_PARTY_NOTICES.md` inside the bundle.

## Source

- Play page: https://uncnate86.github.io/pmm-commons/launch-in-a-box
- Workflow page: https://uncnate86.github.io/pmm-commons/library/launch-in-a-box
- Repo: https://github.com/uncnate86/pmm-commons
