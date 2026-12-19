# Launch in a Box

Turn a product or feature description into a launch-ready pack: an evidence-backed positioning canvas, launch brief, audited announcement copy, messaging audit, and readiness checklist with named owners.

## When to use this

Use this workflow when a launch has a date and a team, and you need one pass from positioning to ready-to-publish assets. Do not use it for a pricing change or a rebrand; those need finance and legal review outside this workflow.

## Read this first

Read `company-context.md` if it exists. Use its ICP, competitors, voice, proof points, and words to avoid. If required inputs are missing, ask once and wait. If the canvas is supplied but not approved, stop at checkpoint 1.

## Inputs

- Product or feature description, launch date, and hard deadlines
- Customer evidence and product notes (or the same facts in `company-context.md`)
- Customer proof points (public or cleared) and competitor notes or links
- Team roles for owners

## Steps

1. **Run `positioning-canvas`.** Follow its required inputs, readback, and evidence rules. Done when the readback and missing list appear, the canvas has buyer, trigger, category, alternative, wedge, 35-word statement, risk, proof gaps, and competitor objections, and every field carries evidence or a bracketed gap.
2. **Human checkpoint: approve the positioning.** The PMM lead reviews the canvas and either approves it or returns edits. Done when the canvas is marked Approved with a name and date, or edits are sent back. Do not continue without approval; an unattended proof run may mark this `PENDING APPROVAL` only when the caller explicitly overrides the gate.
3. **Run `launch-brief`.** Supply the approved canvas, launch date, deadlines, and team roles. Done when the brief has readback and gaps, tier and rationale, audience, core message with three proof-backed points, channels with owners and dates, timeline, risks, open decisions, and a readiness handoff with no unsupported Pass.
4. **Draft the announcement.** Write a 150-word launch post or customer email from the brief's core message and one approved proof point. Done when every claim maps to a proof point in the canvas or brief and no product result is implied without proof.
5. **Run `messaging-house-check` on the announcement.** Supply the draft, channel, the reader action, and the approved canvas. Done when the verdict, claim map, five-item scorecard, rewrite, and issues table are complete.
6. **Human checkpoint: approve the copy.** The PMM lead reviews the audit and rewrite. Done when the copy is marked Approved with a name and date, or returned with edits.
7. **Complete the readiness checklist.** Check positioning, brief, copy, sales enablement asset, measurement plan, and proof clearance. Done when every item is Pass with evidence, or has an owner and a date before launch.

## Human checkpoints

- **After step 1 (before the brief):** the PMM lead approves the positioning canvas. A wrong wedge costs more to fix later than a late brief.
- **After step 5 (before publish):** the PMM lead approves the audited announcement copy.
- If the launch date leaves less time than the asset list needs, stop at step 3 and escalate the date decision.

## Final output

One markdown file named `launch-pack-<id>.md` with these sections:

- `## Positioning canvas` (approved version, with approver and date)
- `## Launch brief` (approved version)
- `## Announcement copy` (audited version)
- `## Messaging audit` (verdict, claim map, scorecard, and issues fixed)
- `## Readiness checklist` (table: item, status, owner, due date)

## Rules

- Do not invent metrics, customers, quotes, dates, owners, or sources. Mark unknowns as `[to verify]` or a bracketed gap.
- Stop at every human checkpoint and wait for a named approval.
- Do not publish or schedule anything; this workflow produces documents only.
- Keep confidential customer or employer material out of the pack.
