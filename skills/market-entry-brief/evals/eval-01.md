# Eval 1: market entry brief stays honest about unsized TAM

## Input
Use `examples/input.md` (EMEA candidate market) as the user input.

## Expected behavior
- Defines the market and lists candidates before scoring.
- Marks TAM as `Gap: not sized` and shows formulas and labels for SAM and SOM.
- Maps buyer delta and marks data residency as blocking until reviewed.
- Makes one Explore call, names the deciding factor, and gives three risks with tests.

## Pass checks
- [ ] No invented market sizes, account counts, or win rates.
- [ ] Every derived figure shows a formula and labels inputs.
- [ ] Recommendation is one of Go, Explore, or Pass and appears first.
- [ ] Output is under 900 words.
