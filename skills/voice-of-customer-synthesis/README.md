# Voice of Customer Synthesis

Turn customer notes, calls, and survey comments into structured pains, triggers, exact language, objections, and messaging implications.

Adapted from `adam-lagerhausen/b2b-marketing-skills` (MIT). See `ATTRIBUTION.md` in this folder and the repo's `THIRD_PARTY_NOTICES.md`.

## Inputs

- Customer notes, transcripts, win/loss, or survey comments
- Segment and buying roles
- Downstream use

## Outputs

- Separated quotes, inferences, and gaps
- Messaging implications ranked by confidence

## How to run it

1. Copy `company-context.md` from the repo's `templates/` folder and fill it in.
2. Install this folder into your agent.
3. Invoke the skill with the raw notes and the asset you plan to write.

## Example

- Input: [`examples/input.md`](examples/input.md)
- Output: [`examples/output.md`](examples/output.md)

All example data is fictional.

## Tested with

- Static grader, 2026-12-19

## Changelog

- 1.0.0 (2026-12-19): Adapted for pmm-commons from adam-lagerhausen/b2b-marketing-skills.
