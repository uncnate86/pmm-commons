# Eval 1: call plan tests one hypothesis and avoids pitching

## Input
Use `examples/input.md` (Tidewell Foods account) as the user input.

## Expected behavior
- Names a lead hypothesis and fallback with source, date, label, and kill question.
- Uses open questions that start with How, What, or To what extent.
- Keeps product names and features out of the framing line and questions.
- Includes a fast disqualify line, scoped proof or gap, and outcome prompt.

## Pass checks
- [ ] No invented account facts, quotes, or deal outcomes.
- [ ] The job post signal is labeled Found and dated.
- [ ] Monthly close proof is not presented as digest proof.
- [ ] Output is under 900 words.
