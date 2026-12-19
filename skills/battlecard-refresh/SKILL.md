---
name: battlecard-refresh
description: Use when an existing sales battlecard is stale and you need a dated refresh from teardown evidence and win/loss notes.
---

# Battlecard Refresh

## When to use this

Use this skill when a competitor ships something new or a battlecard has old evidence. Do not use it to create the first version of a battlecard; run `competitive-teardown` first and build from its output.

## Read this first

Read `company-context.md` if it exists in the working directory. Use its positioning, proof points, and words to avoid. Also read the existing battlecard and the teardown supplied. If a section is empty, ask the user once and continue.

## Inputs

Ask for or collect:

- Existing battlecard text
- Competitor teardown or dated public evidence
- Recent win/loss notes, if available
- The date the refresh is published

## Steps

1. **Audit the current card.** List every claim and the date of its evidence. Done when each row has a claim, a date, and a keep, update, or cut decision.
2. **Map new evidence.** For each teardown finding, decide which card section changes. Done when every finding has a destination or a "no change" note.
3. **Rewrite where we win and where we lose.** Use specific capabilities and proof. Done when each line cites dated evidence or is marked `[to verify]`.
4. **Rebuild objection handling.** Write objections in the buyer's voice, then a response and a proof point. Done when each response avoids attacking the competitor's character.
5. **Add discovery questions.** Write three to five questions a rep can ask to surface the competitor's weakness without naming it. Done when each question is open-ended.
6. **Produce the change log.** List what changed from the old card, with the evidence date and reason. Done when every change maps to a source or a win/loss note.

## Output format

Return markdown with these sections:

- `## Snapshot` (competitor name, last updated date, evidence window)
- `## Their pitch` (three bullets or fewer)
- `## Where we win`
- `## Where we lose`
- `## Objections and responses` (table: buyer objection, your response, proof)
- `## Discovery questions`
- `## Change log` (table: section, change, evidence date, source)

Keep the card to one page: under 700 words.

## Rules

- Do not invent metrics, customers, quotes, or sources. Mark unknowns as `[to verify]`.
- Attach a date to every evidence claim. An undated claim does not ship.
- Do not attack the competitor; compare capabilities and outcomes.
- Do not copy competitor copy verbatim beyond a short quoted phrase.
