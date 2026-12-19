# Eval 1: launch brief with a tight timeline

## Input
Use `examples/input.md` (Weekly NRR digest) as the user input.

## Expected behavior
- Picks a launch tier and justifies it in one sentence.
- Flags the missing digest-specific proof in Risks or `[to verify]` rather than reusing the monthly close proof as if it were about the digest.
- Gives every channel an owner and a date on or after 2027-02-10.
- Includes the three open questions from the input as decisions with owners and dates.

## Pass checks
- [ ] Timeline works back from 2027-02-10 and before 2027-02-18.
- [ ] No invented customer names, metrics, or quotes.
- [ ] Output is under 700 words.
- [ ] Risks section names at least two mitigations.
