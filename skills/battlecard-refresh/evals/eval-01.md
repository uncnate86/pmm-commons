# Eval 1: refresh retires stale claim and adds dates

## Input
Use `examples/input.md` (Acme battlecard refresh) as the user input.

## Expected behavior
- Removes the stale "Acme has no weekly reporting" claim because release notes show it shipped.
- Adds a date and source to every evidence line.
- Replaces the unproven "Acme is slow" attack with a question-based response.
- Keeps the card under 700 words and includes a change log.

## Pass checks
- [ ] No invented metrics, customers, quotes, or sources.
- [ ] Weekly digest claim dated 2026-10-14.
- [ ] At least one `[to verify]` item remains open rather than guessed.
- [ ] Change log maps every changed section to a source or note.
