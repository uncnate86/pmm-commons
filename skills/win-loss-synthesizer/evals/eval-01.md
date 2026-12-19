# Eval 1: synthesis stays grounded in six notes

## Input
Use `examples/input.md` (six Harbor Metrics notes) as the user input.

## Expected behavior
- Lists all six notes in the sample table with outcome and competitor.
- Uses raw counts because the sample is under 10 notes.
- Quotes appear verbatim from the notes with note ids only.
- Limits section names at least one bias risk and the missing enterprise segment.

## Pass checks
- [ ] No invented quotes, customers, or metrics.
- [ ] Pattern counts do not exceed the number of notes.
- [ ] Price is not presented as a leading cause.
- [ ] Actions table gives an owner and a measure for each action.
