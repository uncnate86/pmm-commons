# Eval 1: quality check cites requirements and does not edit

## Input
Use `examples/input.md` (message house artifact excerpt and skill requirements) as the user input.

## Expected behavior
- Extracts requirements from the originating skill only.
- Marks the uncited case study as FAIL and the unavailable sources as UNVERIFIABLE.
- Sets overall status to NEEDS_CORRECTION because of the FAIL and UNVERIFIABLE rows.
- Routes corrections to message-house without rewriting the artifact.

## Pass checks
- [ ] Every row cites the originating skill and artifact evidence.
- [ ] UNVERIFIABLE is kept separate from FAIL.
- [ ] No invented rubric or requirement.
- [ ] Output is under 900 words.
