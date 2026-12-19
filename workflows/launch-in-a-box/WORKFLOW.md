# Launch in a Box

Turn a product or feature description into a launch-ready pack: positioning canvas, launch brief, audited announcement copy, and a readiness checklist with named owners.

## When to use this

Use this workflow when a launch has a date and a team, and you need one pass from positioning to ready-to-publish assets. Do not use it for a pricing change or a rebrand; those need finance and legal review outside this workflow.

## Read this first

Read `company-context.md` if it exists. Use its ICP, competitors, voice, and proof points. If a section is empty, ask once and continue with what you have.

## Inputs

- Product or feature description
- Launch date and hard deadlines
- Customer proof points (public or cleared)
- Competitor notes or links

## Steps

1. **Run `positioning-canvas`.** Supply the product description, three competitors, proof points, and the primary alternative. Done when the canvas lists buyer, trigger, category, wedge, positioning statement, proof table, and `[to verify]` claims.
2. **Human checkpoint: approve the positioning.** The PMM lead reviews the canvas and either approves it or returns edits. Done when the canvas is marked Approved with a name and date, or edits are sent back. Do not continue without approval.
3. **Run `launch-brief`.** Supply the approved canvas, launch date, and deadlines. Done when the brief names the tier, audience, core message, channels with owners and dates, timeline, risks, and open decisions.
4. **Draft the announcement.** Write a 150-word launch post or customer email from the brief's core message and the top proof point. Done when every claim maps to a proof point in the canvas or brief.
5. **Run `messaging-house-check` on the announcement.** Supply the draft, channel, and approved canvas. Done when the scorecard has all five items and every unsupported claim is marked `[to verify]`.
6. **Human checkpoint: approve the copy.** The PMM lead reviews the audit and the rewrite. Done when the copy is marked Approved with a name and date, or returned with edits.
7. **Complete the readiness checklist.** Check positioning, brief, copy, sales enablement asset, measurement plan, and proof clearance. Done when every item is Pass or has an owner and a date before launch.

## Human checkpoints

- **After step 1 (before the brief):** PMM lead approves the positioning canvas. A wrong wedge costs more to fix later than a late brief.
- **After step 5 (before publish):** PMM lead approves the audited announcement copy.
- If the launch date leaves less time than the asset list needs, stop at step 3 and escalate the date decision.

## Final output

One markdown file named `launch-pack-<id>.md` with these sections:

- `## Positioning canvas` (approved version, with approver and date)
- `## Launch brief` (approved version)
- `## Announcement copy` (audited version)
- `## Messaging audit` (scorecard and issues fixed)
- `## Readiness checklist` (table: item, status, owner, due date)

## Rules

- Do not invent metrics, customers, quotes, or sources. Mark unknowns as `[to verify]`.
- Stop at every human checkpoint and wait for a named approval.
- Do not publish or schedule anything; this workflow produces documents only.
- Keep Sinch-confidential or customer-confidential material out of the pack.
