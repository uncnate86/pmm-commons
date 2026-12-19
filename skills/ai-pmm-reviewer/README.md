# AI PMM Reviewer

Review an AI-assisted B2B marketing draft for strategic sharpness, proof, customer language, plain English, and AI tells.

Adapted from `adam-lagerhausen/b2b-marketing-skills` (MIT). See `ATTRIBUTION.md` in this folder and the repo's `THIRD_PARTY_NOTICES.md`.

## Inputs

- Draft, channel, and reader
- Positioning or company context
- Customer proof and competitive notes

## Outputs

- Scored review with issues by layer
- Rewrite where the fix is clear, plus evidence gaps

## How to run it

1. Copy `company-context.md` from the repo's `templates/` folder and fill it in.
2. Install this folder into your agent.
3. Invoke the skill with the draft and the channel it is for.

## Example

- Input: [`examples/input.md`](examples/input.md)
- Output: [`examples/output.md`](examples/output.md)

All example data is fictional.

## Tested with

- Static grader, 2026-12-19

## Changelog

- 1.0.0 (2026-12-19): Adapted for pmm-commons from adam-lagerhausen/b2b-marketing-skills.
