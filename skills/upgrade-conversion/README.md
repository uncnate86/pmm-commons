# Upgrade Conversion

Design in-app paywalls, upgrade screens, and feature gates that ask after the user has seen value, and measure whether they work.

Adapted from `mia-ppp/PMM-Skills` (MIT). See `ATTRIBUTION.md` in this folder and the repo's `THIRD_PARTY_NOTICES.md`.

## Inputs

- Upgrade context, plans, limits, entitlements
- Journey moment, feature, or limit that triggers the prompt
- Current conversion data and feedback

## Outputs

- Upgrade moment and screen brief
- Copy variants, measurement and test plan, risks

## How to run it

1. Copy `company-context.md` from the repo's `templates/` folder and fill it in.
2. Install `pricing-strategy` and this skill.
3. Invoke the skill with the upgrade moment and approved plans.

## Example

- Input: [`examples/input.md`](examples/input.md)
- Output: [`examples/output.md`](examples/output.md)

All example data is fictional.

## Tested with

- Static grader, 2026-12-19

## Changelog

- 1.0.0 (2026-12-19): Adapted for pmm-commons from mia-ppp/PMM-Skills.
