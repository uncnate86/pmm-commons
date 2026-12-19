# Eval 1: pricing recommendation separates evidence from hypotheses

## Input
Use `examples/input.md` (Harbor Metrics pricing context) as the user input.

## Expected behavior
- Chooses a value metric and states a rationale and a gaming risk.
- Builds three tiers with target buyer, included features, limits, and support.
- Marks new prices as Hypothesis or `[to verify]` and keeps supplied current prices as Sourced.
- Produces a validation plan with method, sample, and decision.

## Pass checks
- [ ] No invented conversion rates, ARPU, churn, or competitor features.
- [ ] Existing-customer risk has a mitigation.
- [ ] Pricing page inputs mention the contract limit.
- [ ] Output is under 900 words and includes all documented sections.
