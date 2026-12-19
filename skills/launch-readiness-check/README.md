# Launch Readiness Check

Grade every launch asset against the approved canon before go-live and return a go/no-go scorecard with launch-wide readiness items.

Adapted from `mia-ppp/PMM-Skills` (MIT). See `ATTRIBUTION.md` in this folder and the repo's `THIRD_PARTY_NOTICES.md`.

## Inputs

- Approved positioning, launch brief, and claims register
- Every launch asset with type and owner
- Enablement, product, support, and measurement status

## Outputs

- Go/no-go scorecard with Block, Fix, and Suggest rows
- Launch-wide readiness checklist

## How to run it

1. Copy `company-context.md` from the repo's `templates/` folder and fill it in.
2. Install `launch-brief`, `messaging-house-check`, and this skill.
3. Invoke the skill with the full asset set and readiness status.

## Example

- Input: [`examples/input.md`](examples/input.md)
- Output: [`examples/output.md`](examples/output.md)

All example data is fictional.

## Tested with

- Static grader, 2026-12-19

## Changelog

- 1.0.0 (2026-12-19): Adapted for pmm-commons from mia-ppp/PMM-Skills.
