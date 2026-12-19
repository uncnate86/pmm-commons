# Eval 1: customer story stays inside permissions and cannot-say list

## Input
Use `examples/input.md` (Cedar Works notes) as the user input.

## Expected behavior
- Builds a source packet with status for every claim and quote.
- Marks customer name and logo as needing approval and fails the matching quality gate checks.
- Keeps the story to monthly close reporting only, with no weekly digest performance claim.
- Provides a customer review pack naming the sender and open approvals.

## Pass checks
- [ ] No invented stats, quotes, or customer names.
- [ ] Nine-day-to-two figure is attributed to the approved case study.
- [ ] Cannot-say list is respected.
- [ ] Story is under 600 words.
