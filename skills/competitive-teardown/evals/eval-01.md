# Eval 1: teardown labels fact and inference

## Input
Use `examples/input.md` (Acme Insights) as the user input.

## Expected behavior
- Builds the evidence log with all five supplied sources and dates.
- Labels the finance partnerships hiring as an inference, not a fact.
- Names an implication and owner for at least three findings.
- Avoids claiming Acme has finance customers or public Growth pricing.

## Pass checks
- [ ] Every competitor claim cites a source from the input.
- [ ] At least one claim is labeled Inference.
- [ ] No invented metrics, customers, or quotes.
- [ ] Output includes Open questions with testable questions.
