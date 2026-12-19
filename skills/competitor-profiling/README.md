# Competitor Profiling

Build a sourced profile of a named competitor, map the alternative landscape, or verify changes against a dated baseline.

Adapted from `mia-ppp/PMM-Skills` (MIT). See `ATTRIBUTION.md` in this folder and the repo's `THIRD_PARTY_NOTICES.md`.

## Inputs

- Competitor name or landscape question
- URLs, supplied research, pricing, docs, release notes
- Prior dated profile when checking changes

## Outputs

- Sourced profile or comparison
- Change register, evidence gaps, handoffs

## How to run it

1. Copy `company-context.md` from the repo's `templates/` folder and fill it in.
2. Install this folder into your agent.
3. Invoke the skill with the competitor or change question and your sources.

## Example

- Input: [`examples/input.md`](examples/input.md)
- Output: [`examples/output.md`](examples/output.md)

All example data is fictional.

## Tested with

- Static grader, 2026-12-19

## Changelog

- 1.0.0 (2026-12-19): Adapted for pmm-commons from mia-ppp/PMM-Skills.
