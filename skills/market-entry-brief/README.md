# Market Entry Brief

Evaluate a new segment or region and return a go, explore, or pass call with labeled market sizing, buyer delta, constraints, and entry risks.

Adapted from `mia-ppp/PMM-Skills` (MIT). See `ATTRIBUTION.md` in this folder and the repo's `THIRD_PARTY_NOTICES.md`.

## Inputs

- Current market and candidate market
- Goal, timeline, and definition of worth it
- Sourced figures, CRM counts, pricing, constraints

## Outputs

- One-line Go, Explore, or Pass call
- Market definition, sizing, scorecard, buyer delta, constraints, risks

## How to run it

1. Copy `company-context.md` from the repo's `templates/` folder and fill it in.
2. Install this folder into your agent.
3. Invoke the skill with the candidate market and your sourced data.

## Example

- Input: [`examples/input.md`](examples/input.md)
- Output: [`examples/output.md`](examples/output.md)

All example data is fictional.

## Tested with

- Static grader, 2026-12-19

## Changelog

- 1.0.0 (2026-12-19): Adapted for pmm-commons from mia-ppp/PMM-Skills.
