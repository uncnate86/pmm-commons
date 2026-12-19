# Positioning Canvas

Produce a one-page positioning canvas from product research and competitor notes. Built for PMMs, PMs, and founders preparing a launch, pitch, or messaging review.

## Inputs

- Product description
- Three competitors
- Customer proof points
- The primary alternative buyers use today

## Outputs

- Positioning canvas with buyer, trigger, category, wedge, statement, proof table, and objection responses
- A list of claims marked `[to verify]`

## How to run it

1. Copy `company-context.md` from the repo's `templates/` folder and fill it in.
2. Install this folder into your agent.
3. Invoke the skill. Supply the inputs if the agent asks.

## Example

- Input: [`examples/input.md`](examples/input.md)
- Output: [`examples/output.md`](examples/output.md)

All example data is fictional.

## Tested with

- Claude and Codex, 2026-12-19

## Changelog

- 1.1.0 (2026-12-19): Evidence-backed upgrade: required inputs, readback, evidence per field, 3-attribute cap, 35-word statement, risk named, banned words.
- 1.0.0 (2026-12-19): Initial version.
