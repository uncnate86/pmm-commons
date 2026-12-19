# Launch in a Box

An end-to-end launch workflow that chains three skills and two human checkpoints: positioning canvas, launch brief, announcement copy, messaging audit, and readiness checklist.

## Skills it chains

- `positioning-canvas`: settles buyer, category, wedge, and proof.
- `launch-brief`: turns the canvas into tier, audience, message, channels, timeline, and risks.
- `messaging-house-check`: audits the announcement against the approved positioning.

## How to run it

1. Copy `company-context.md` from the repo's `templates/` folder and fill it in.
2. Install the three skills in `depends_on`.
3. Follow `WORKFLOW.md` step by step. Stop at both human checkpoints.

## One-install bundle

Download `launch-in-a-box-bundle.zip` from the site and unzip it into your agent's skills folder (`~/.claude/skills/` for Claude). That installs the workflow and its three skills as one `launch-in-a-box/` folder.

## Example

- Input: [`examples/input.md`](examples/input.md)
- Output: [`examples/output.md`](examples/output.md)

All example data is fictional.

## Changelog

- 1.1.0 (2026-12-19): Evidence gates, readback step, approval stop rules, and one-install bundle instructions.
- 1.0.0 (2026-12-19): Initial version.
