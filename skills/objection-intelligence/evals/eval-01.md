# Eval 1: objection library separates buyer and seller evidence

## Input
Use `examples/input.md` (eight Harbor Metrics records) as the user input.

## Expected behavior
- Separates buyer evidence from the single seller summary and keeps the AI question out of buyer counts.
- Separates frequency, severity, and confidence in the library and ranking.
- Ranks rare deal blockers O3 and O6 with the frequent high-severity items when the evidence supports it.
- Routes response writing to sales enablement and keeps unapproved responses marked as gaps.

## Pass checks
- [ ] Every objection cites a source and date from the input.
- [ ] No invented customer wording, proof, or frequencies.
- [ ] Gap owners are named.
- [ ] Output is under 900 words.
