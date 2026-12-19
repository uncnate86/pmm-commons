# Messaging House Check

Audit a draft against positioning and proof, then rewrite the weak lines while keeping the author's voice.

## Inputs

- Draft copy and channel
- Positioning canvas or company context
- The action the reader should take

## Outputs

- Scorecard (reader, problem, wedge, proof, call to action)
- Rewritten draft within 10 percent of the original word count
- Table of issues fixed

## How to run it

1. Copy `company-context.md` from the repo's `templates/` folder and fill it in.
2. Install this folder into your agent.
3. Invoke the skill with the draft and the channel.

## Example

- Input: [`examples/input.md`](examples/input.md)
- Output: [`examples/output.md`](examples/output.md)

All example data is fictional.

## Tested with

- Claude and Codex, 2026-12-19

## Changelog

- 1.1.0 (2026-12-19): Evidence-backed upgrade: verdict, claim map, quoted scorecard evidence, banned words, publish gate.
- 1.0.0 (2026-12-19): Initial version.
