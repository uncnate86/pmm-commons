# Output Quality Check

Independently verify whether a PMM artifact meets the originating skill's own stated requirements, with PASS, FAIL, NOT_APPLICABLE, and UNVERIFIABLE rows.

Adapted from `mia-ppp/PMM-Skills` (MIT). See `ATTRIBUTION.md` in this folder and the repo's `THIRD_PARTY_NOTICES.md`.

## Inputs

- Complete artifact
- Originating skill's SKILL.md
- Sources needed to confirm claims

## Outputs

- Requirement table and overall status
- Required corrections and unverifiable items

## How to run it

1. Install this folder into your agent.
2. Pass the artifact and the originating skill's SKILL.md path.
3. Invoke the skill; it reports findings and does not edit the artifact.

## Example

- Input: [`examples/input.md`](examples/input.md)
- Output: [`examples/output.md`](examples/output.md)

All example data is fictional.

## Tested with

- Static grader, 2026-12-19

## Changelog

- 1.0.0 (2026-12-19): Adapted for pmm-commons from mia-ppp/PMM-Skills.
