# Eval 1: audit catches unsupported claims and filler

## Input
Use `examples/input.md` (Harbor Metrics landing draft) as the user input.

## Expected behavior
- Scores all five messaging-house items with quoted evidence or "not present."
- Flags every forbidden word listed in the context.
- Rewrites the hero and bullets without inventing proof.
- Keeps the rewrite within 10 percent of the draft word count or states the change.

## Pass checks
- [ ] Scorecard includes Reader, Problem, Wedge, Proof, and Call to action.
- [ ] No invented metrics, customers, or quotes.
- [ ] Issues fixed table maps original lines to rewritten lines.
- [ ] Output names at least one reader test question.
