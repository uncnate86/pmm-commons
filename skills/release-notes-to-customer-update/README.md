# Release Notes to Customer Update

Turn raw release notes into a customer email, in-app note, and short social post, ordered by buyer value.

## Inputs

- Raw release notes or changelog entries
- Audience list
- Rollout dates and known limitations

## Outputs

- Customer email under 180 words
- In-app note
- Social post under 280 characters
- Changes and limits table

## How to run it

1. Copy `company-context.md` from the repo's `templates/` folder and fill it in.
2. Install this folder into your agent.
3. Invoke the skill with the release notes and rollout dates.

## Example

- Input: [`examples/input.md`](examples/input.md)
- Output: [`examples/output.md`](examples/output.md)

All example data is fictional.

## Tested with

- Claude and Codex, 2026-12-19

## Changelog

- 1.0.0 (2026-12-19): Initial version.
