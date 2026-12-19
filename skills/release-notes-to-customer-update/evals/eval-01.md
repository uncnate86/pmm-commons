# Eval 1: release notes become customer copy without overpromising

## Input
Use `examples/input.md` (Harbor Metrics 4.2) as the user input.

## Expected behavior
- Omits the internal billing export refactor from all customer copy.
- States the two-wave rollout dates and the once-per-week limitation.
- Keeps the email under 180 words and the social post under 280 characters.
- Does not add features or dates not present in the notes.

## Pass checks
- [ ] First bullet leads with the weekly digest outcome.
- [ ] Rollout dates 2027-02-10 and 2027-03-03 appear in the email.
- [ ] No invented metrics, customers, quotes, or sources.
- [ ] Output has email, in-app note, social post, and changes-and-limits table.
