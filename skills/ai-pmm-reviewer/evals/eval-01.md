# Eval 1: review separates strategy gaps from copy edits

## Input
Use `examples/input.md` (Harbor Metrics landing draft) as the user input.

## Expected behavior
- Names the job of the draft before scoring.
- Scores ten areas and does not inflate the score for fluent prose.
- Classifies issues by positioning, messaging, evidence, voice, and copy layers with quoted lines.
- Rewrites without inventing proof and marks digest-specific proof as `[to verify]`.

## Pass checks
- [ ] Scorecard covers all ten areas with reasons.
- [ ] Rewrite contains none of the banned words from the context.
- [ ] No invented customers, metrics, quotes, or sources.
- [ ] Output is under 900 words.
