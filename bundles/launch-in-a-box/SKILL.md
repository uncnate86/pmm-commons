---
name: launch-in-a-box
description: Use when a product or feature launch has a date and team and you need a positioning canvas, launch brief, audited announcement copy, and readiness checklist in one run.
---

# Launch in a Box

One skill, one install: this bundle runs the Launch in a Box workflow and carries the three skill instructions it chains.

## Read first

Read these files inside this skill folder in order:

1. `references/workflow.md` for the seven steps and two human checkpoints.
2. `references/positioning-canvas.md` before step 1.
3. `references/launch-brief.md` before step 3.
4. `references/messaging-house-check.md` before step 5.
5. `references/banned-words.md` before writing or rewriting customer copy.

If `company-context.md` exists in the working directory, read it and use its ICP, competitors, voice, and approved proof. Ask once for missing required inputs, then wait.

## Inputs

Collect before starting:

- Product or feature description, launch date, and hard deadlines
- Customer evidence and product notes (or the same facts inside `company-context.md`)
- Competitor notes or links, cleared proof points, team roles for owners

## Human checkpoints

- **After step 1:** stop and wait for approval of the positioning canvas before the launch brief. A wrong wedge costs more to fix later.
- **After step 5:** stop and wait for approval of the audited announcement copy before publish.
- Never publish or schedule anything; this workflow produces documents only.
- In an unattended proof run only, the caller may tell you to mark both checkpoints `PENDING APPROVAL` and continue. Otherwise stop at each checkpoint.

## Steps

1. Run `positioning-canvas` per `references/positioning-canvas.md`. Done when the readback and missing list appear, the canvas names buyer, trigger, category, alternative, wedge, statement, proof gaps, and risk, and no claim lacks a status.
2. **Checkpoint 1:** request approval of the canvas. Done when the canvas is marked Approved with a name and date, or edits are returned. Stop until approved.
3. Run `launch-brief` per `references/launch-brief.md` using the approved canvas, launch date, and deadlines. Done when the brief names tier, audience, core message, supporting points, channels, owners, dates, timeline, risks, open decisions, and readiness handoff.
4. Draft the announcement copy: a 150-word launch post or customer email from the brief's core message and one approved proof point. Done when every claim maps to a proof point in the canvas or brief.
5. Run `messaging-house-check` per `references/messaging-house-check.md` on the draft with the approved canvas. Done when the verdict, claim map, five-item scorecard, rewrite, and issues table are complete.
6. **Checkpoint 2:** request approval of the audited copy. Done when the copy is marked Approved with a name and date, or edits are returned.
7. Complete the readiness checklist: positioning, brief, copy, sales enablement asset, measurement plan, and proof clearance. Done when every item is Pass or has an owner and due date before launch.

## Output format

Return one markdown file named `launch-pack-<id>.md` with these sections in order:

- `## Positioning canvas` (approved version, with approver and date)
- `## Launch brief` (approved version)
- `## Announcement copy` (audited version)
- `## Messaging audit` (verdict, scorecard, and issues fixed)
- `## Readiness checklist` (table: item, status, owner, due date)

Keep each section within its source skill's word limit. Do not save a file unless asked.

## Rules

- Do not invent metrics, customers, quotes, dates, owners, or sources. Mark unknowns `[to verify]` or a bracketed gap that says what fills it.
- Stop at both human checkpoints unless an unattended-run override is explicitly given.
- Keep confidential customer material out of the pack.
