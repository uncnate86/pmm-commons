# Eval 1: upgrade brief respects pricing and admits low sample

## Input
Use `examples/input.md` (Starter contract limit) as the user input.

## Expected behavior
- Places the prompt at the limit after value is shown and includes an escape hatch.
- Uses approved plan facts, price, and proof; does not invent discounts or tiers.
- Names primary and guardrail metrics and admits the test is underpowered.
- Flags dark-pattern and plan-fit risks with owners.

## Pass checks
- [ ] No invented prices, limits, or discounts.
- [ ] Case study stays scoped to monthly close.
- [ ] Every screen element ties to an approved plan fact or proof.
- [ ] Output is under 900 words.
