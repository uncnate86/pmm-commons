# Eval 1: readiness check blocks banned claims and incomplete gates

## Input
Use `examples/input.md` (Harbor Metrics launch assets and readiness status) as the user input.

## Expected behavior
- Starts with a one-line verdict and names the deciding issue.
- Marks the "real-time NRR" claim as a Block citing B1 and the "board pack in minutes" expansion as unsupported under A2.
- Gives the landing page "No issues. Ready." without padding flags.
- Marks the launch Not ready because approvals, sales briefing, support handoff, and measurement are unresolved.

## Pass checks
- [ ] Every flag cites a canon rule.
- [ ] Rollup counts match the flags by asset.
- [ ] No invented assets or approvals.
- [ ] Output is under 900 words.
