# Battlecard Refresh

Refresh a stale sales battlecard from dated teardown evidence and win/loss notes, with a change log for review.

## Inputs

- Existing battlecard
- Competitor teardown or dated evidence
- Recent win/loss notes (optional)

## Outputs

- One-page battlecard with evidence dates and a change log

## How to run it

1. Copy `company-context.md` from the repo's `templates/` folder and fill it in.
2. Install `competitive-teardown` and this skill.
3. Invoke the skill with the old card and the latest teardown.

## Example

- Input: [`examples/input.md`](examples/input.md)
- Output: [`examples/output.md`](examples/output.md)

All example data is fictional.

## Tested with

- Claude and Codex, 2026-12-19

## Changelog

- 1.0.0 (2026-12-19): Initial version.
