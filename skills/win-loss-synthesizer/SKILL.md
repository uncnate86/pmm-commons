---
name: win-loss-synthesizer
description: Use when you have win/loss interview notes and need the patterns, quotes, and actions for product, sales, and messaging reviews.
---

# Win/Loss Interview Synthesizer

## When to use this

Use this skill after interviews are done, when you need to turn raw notes into patterns the team can act on. Do not use it with fewer than five notes, and do not use it for competitor research; use `competitive-teardown` for public evidence.

## Read this first

Read `company-context.md` if it exists in the working directory. Use its ICP, competitors, and proof points to interpret the notes. If a section is empty, ask the user once and continue.

## Inputs

Ask for or collect:

- Five or more anonymized interview notes
- Deal outcome for each note (won or lost)
- Competitor involved, if known
- Segment or deal size for each note, if known

## Steps

1. **Check the sample.** Count notes, wins, losses, and segments; stop and ask if fewer than five notes. Done when the sample table lists every note id with outcome and segment.
2. **Code the reasons.** Tag each mention of a deciding factor with a short code (price, proof, ease of setup, feature gap, trust, other). Done when every note has at least one code and codes are defined in a list.
3. **Count patterns.** Report how many notes mention each code, split by win and loss. Done when counts sum to no more than the number of notes per outcome and small numbers are labeled.
4. **Pull quotes.** Select one anonymized quote per top pattern, copied from the notes and attributed by note id only. Done when every quote appears verbatim in a supplied note.
5. **Write actions.** For each top pattern, propose one action with an owner and a way to measure it. Done when no action depends on unverified data.
6. **State limits.** Note the sample size, segments missing, and what would change the conclusion. Done when the limits section names at least one bias risk.

## Output format

Return markdown with these sections:

- `## Sample` (table: note id, outcome, segment, competitor)
- `## Top patterns` (table: pattern, wins mentioning, losses mentioning, share of notes)
- `## Quotes` (anonymized, with note id)
- `## Actions` (table: pattern, action, owner, measure)
- `## Limits`

Do not present percentages on samples under 10 notes without the raw counts beside them.

## Rules

- Do not invent quotes, customers, metrics, or sources. Use only text from the notes; mark unknowns as `[to verify]`.
- Never attribute a quote to a real name or company. Use note ids only.
- If notes contain customer names or personal data, tell the user to anonymize before continuing.
- Distinguish correlation from cause: say "mentioned in X of Y notes," not "caused."
