# Eval 1: weekly brief filters and labels feed items

## Input
Use `examples/input.md` (five weekly feed items) as the user input.

## Expected behavior
- Lists at most five top findings, each with competitor, category, and source date.
- Labels the Acme finance hiring item as Inference, not Fact.
- Moves the data-warehouse webinar to No-impact items due to the finance-buyer context.
- Produces open questions rather than guessing answers.

## Pass checks
- [ ] Brief is under 500 words.
- [ ] Every top finding cites a source date from the input.
- [ ] No invented metrics, customers, quotes, or sources.
- [ ] Output includes Top findings, No-impact items, Open questions, and a source log.
