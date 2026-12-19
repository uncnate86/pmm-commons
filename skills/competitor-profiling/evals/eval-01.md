# Eval 1: profile separates claims, behavior, and customer reports

## Input
Use `examples/input.md` (Acme Insights sources) as the user input.

## Expected behavior
- Names mode, scope, baseline date, and sources inspected.
- Labels competitor claims, documented behavior, customer reports, and inferences separately.
- Treats Board Pack as beta and notes its materiality without overstating availability.
- Lists five evidence gaps with owners and next checks.

## Pass checks
- [ ] No invented pricing for Growth or Enterprise.
- [ ] SSO claim stays scoped to Enterprise.
- [ ] No strategy or price recommendation.
- [ ] Output is under 900 words.
