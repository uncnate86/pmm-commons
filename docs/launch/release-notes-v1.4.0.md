# pmm-commons v1.4.0

## What's new

- **One-install Launch in a Box bundle:** https://uncnate86.github.io/pmm-commons/downloads/launch-in-a-box-bundle.zip
  - One `launch-in-a-box/` folder with the entry `SKILL.md`, the workflow, all three skill instructions, and the banned-words reference.
  - Install: `unzip launch-in-a-box-bundle.zip -d ~/.claude/skills/` (or another agent's skills folder).
  - Source lives in `bundles/launch-in-a-box/`; the build generates the zip and a unit test checks its contents.
- **Flagship chain upgraded to the evidence standard (v1.1.0):**
  - `positioning-canvas`: required inputs or stop, readback and missing list, evidence beside every field, at most 3 attributes, 35-word statement, named risk, banned-words reference, bracketed gaps.
  - `launch-brief`: approved-canvas gate, readback and gaps, proof-backed supporting points, scheduling checks, readiness handoff with no unsupported Pass.
  - `messaging-house-check`: verdict (`Publishable`, `Needs fixes`, `Blocked`), claim map, quoted scorecard evidence, banned-words check, rewrite within 10%.
  - Workflow and examples updated to match.
- All 30 items remain at 100/100 on the static grader; 55 tests pass.

## Note on the proof run

The 2026-12-19 public proof run used skills v1.0.0 and is preserved as run. A rerun against v1.1.0 is the next proof step.

## Links

- Play + install: https://uncnate86.github.io/pmm-commons/launch-in-a-box
- Proof run: https://uncnate86.github.io/pmm-commons/proof/launch-in-a-box
- Repo: https://github.com/uncnate86/pmm-commons
