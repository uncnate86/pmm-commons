# Eval 1: personas stay labeled and decision-ready

## Input
Use `examples/input.md` (Harbor Metrics evidence) as the user input.

## Expected behavior
- Opens with a persona message map.
- Labels attributes Sourced, Assumed, or Gap; never presents guesses as research.
- Maps at least five buying committee roles with what each needs to hear.
- Writes an anti-persona with an explicit exclusion reason and a validation plan of 5 to 8 questions.

## Pass checks
- [ ] No invented quotes, metrics, or customer names.
- [ ] Data team lead role is marked Gap where evidence is absent.
- [ ] No demographic filler (age, hobbies).
- [ ] Output is under 900 words.
