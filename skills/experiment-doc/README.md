# Experiment Doc

Turn a growth or product test idea into a scored experiment brief with a sample-size check, success criteria, and stop rules.

Adapted from `stefanoskarakasis/Product-Marketing-Skills` (MIT). See `ATTRIBUTION.md` in this folder and the repo's `THIRD_PARTY_NOTICES.md`.

## Inputs

- Test idea, exact metric, baseline, target
- Audience and weekly traffic
- Mechanism evidence and prior tests

## Outputs

- Rigor score and approve or reject decision
- Experiment brief or gaps to fix

## How to run it

1. Copy `company-context.md` from the repo's `templates/` folder and fill it in.
2. Install `pmm-metrics` and this skill.
3. Invoke the skill with the idea, baseline, and traffic numbers.

## Example

- Input: [`examples/input.md`](examples/input.md)
- Output: [`examples/output.md`](examples/output.md)

All example data is fictional.

## Tested with

- Static grader, 2026-12-19

## Changelog

- 1.0.0 (2026-12-19): Adapted for pmm-commons from stefanoskarakasis/Product-Marketing-Skills.
