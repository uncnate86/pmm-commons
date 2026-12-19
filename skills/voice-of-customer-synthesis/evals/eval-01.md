# Eval 1: synthesis separates customer quotes from PMM inference

## Input
Use `examples/input.md` (six anonymized Harbor Metrics notes) as the user input.

## Expected behavior
- Quotes only language present in the notes and uses note ids, not customer names.
- Separates what was said, what it points to, inference, and what to validate.
- Names the status quo, trigger, and jobs to be done in buyer language.
- Labels confidence and states the sample limits in the closing section.

## Pass checks
- [ ] No invented quotes, metrics, or customers.
- [ ] Messaging implications tie to findings and show proof or gap.
- [ ] SSO and traceability appear as gaps, not solved claims.
- [ ] Output is under 900 words.
