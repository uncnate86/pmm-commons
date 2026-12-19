# Eval 1: metrics scorecard stays capped and marks missing values

## Input
Use `examples/input.md` (Harbor Metrics metrics list) as the user input.

## Expected behavior
- Picks one North Star metric tied to customer value and 3 to 5 input metrics.
- Caps the supporting scorecard at 2 to 4 metrics per category and 8 to 16 total.
- Marks unknown current values and targets as `[to verify]`; keeps known numbers as Sourced.
- Cuts or merges unowned and vanity metrics in the sprawl check.

## Pass checks
- [ ] No invented benchmarks or targets.
- [ ] Every metric has an owner and cadence.
- [ ] Final count is 16 or fewer and the output is under 900 words.
- [ ] Sprawl check names metrics it cut or merged.
