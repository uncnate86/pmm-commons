# Eval 1: positioning canvas from thin inputs

## Input
Use `examples/input.md` (Harbor Metrics) as the user input.

## Expected behavior
- Produces every section named in the output format.
- Names the buyer as finance and RevOps, not "all businesses."
- Marks weekly cadence and pricing as `[to verify]` instead of inventing details.
- Responds to all three alternatives: Acme Insights, GlobalDash, and spreadsheets.

## Pass checks
- [ ] No invented metrics, customers, or quotes; the nine-day-to-two-days figure is attributed to the case study.
- [ ] Positioning statement follows the "For ... who ... is a ... that ... Unlike ..." form.
- [ ] Proof table includes at least one `[to verify]` item.
- [ ] Output is under 600 words.
