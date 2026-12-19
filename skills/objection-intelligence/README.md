# Objection Intelligence

Build a sourced, prioritized library of recurring buyer objections from calls, win/loss notes, and customer feedback.

Adapted from `mia-ppp/PMM-Skills` (MIT). See `ATTRIBUTION.md` in this folder and the repo's `THIRD_PARTY_NOTICES.md`.

## Inputs

- Call, win/loss, CRM, or review records
- Persona, segment, and stage when known
- Current approved responses and proof

## Outputs

- Objection library table with evidence, category, frequency, severity, and confidence
- Prioritization, conflicts, gaps, and handoffs

## How to run it

1. Copy `company-context.md` from the repo's `templates/` folder and fill it in.
2. Install this folder into your agent.
3. Invoke the skill with the notes and the period covered.

## Example

- Input: [`examples/input.md`](examples/input.md)
- Output: [`examples/output.md`](examples/output.md)

All example data is fictional.

## Tested with

- Static grader, 2026-12-19

## Changelog

- 1.0.0 (2026-12-19): Adapted for pmm-commons from mia-ppp/PMM-Skills.
