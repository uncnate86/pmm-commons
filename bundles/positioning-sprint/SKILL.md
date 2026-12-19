---
name: positioning-sprint
description: Use when you have customer evidence and product notes and need an approved positioning canvas, a message house, and an audited launch draft in one run.
---

# Positioning Sprint

One skill, one install: this bundle runs the positioning-to-message sequence and carries the three skill instructions it chains.

## Read first

Read these files inside this skill folder in order:

1. `references/positioning-canvas.md` before step 1.
2. `references/message-house.md` before step 3.
3. `references/messaging-house-check.md` before step 5.
4. `references/banned-words.md` before writing or rewriting copy.

If `company-context.md` exists in the working directory, read it and use its ICP, competitors, voice, and approved proof. Ask once for missing required inputs, then wait.

## Inputs

Collect before starting:

- Product or feature, buyer trigger, and any launch date
- Customer evidence (calls, win/loss notes) and product notes
- Competitors or alternatives, cleared proof points, existing draft copy if any
- Team roles for owners

## Human checkpoints

- **After step 1:** stop and wait for approval of the positioning canvas.
- **After step 3:** stop and wait for approval of the message house.
- **After step 5:** stop and wait for approval of the audited copy.
- Never publish or schedule anything. In an unattended proof run only, the caller may override the stops and ask you to mark each checkpoint `PENDING APPROVAL`.

## Steps

1. Run `positioning-canvas` per `references/positioning-canvas.md`. Done when the readback and missing list appear, every field carries evidence or a bracketed gap, the statement is 35 words or fewer, and the risk is named.
2. **Checkpoint 1:** request approval of the canvas. Done when it is approved with a name and date, or edits are returned. Stop until approved.
3. Run `message-house` per `references/message-house.md` using the approved canvas. Done when the roof fields are complete, descriptions meet their word limits, no more than three pillars are used, and every gap is marked `[MISSING]`.
4. **Checkpoint 2:** request approval of the message house. Done when it is approved with a name and date, or edits are returned. Stop until approved.
5. Draft a 100-word launch paragraph from the approved message house, or use a draft the user supplied. Run `messaging-house-check` per `references/messaging-house-check.md`. Done when the verdict, claim map, five-item scorecard, rewrite, and issues table are complete.
6. **Checkpoint 3:** request approval of the audited copy. Done when it is approved with a name and date, or edits are returned.
7. Collect open gaps with owners into one list. Done when every unproven claim or missing input has an owner and a next question.

## Output format

Return one markdown file named `positioning-pack-<id>.md` with these sections in order:

- `## Positioning canvas` (approved version, with approver and date)
- `## Message house` (approved version)
- `## Launch paragraph` (draft before audit)
- `## Messaging audit` (verdict, claim map, scorecard, and issues fixed)
- `## Gaps and owners` (table: gap, why it matters, owner, next question)

Do not save a file unless asked.

## Rules

- Do not invent metrics, customers, quotes, dates, owners, or sources. Mark unknowns `[to verify]`, `[MISSING]`, or a bracketed gap that says what fills it.
- Stop at all three human checkpoints unless an unattended-run override is explicitly given.
- Keep confidential customer or employer material out of the pack.
