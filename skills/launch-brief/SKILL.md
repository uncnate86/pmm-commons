---
name: launch-brief
description: Use when an approved positioning canvas and a launch date exist and the team needs one brief covering audience, message, channels, owners, timeline, and risks.
---

# Launch Brief

## When to use this

Use this skill when a feature or product has a launch date and an approved positioning canvas, and product, sales, and marketing need one brief to work from. Do not use it to create positioning; finish `positioning-canvas` and get it approved first.

## Read this first

Read `company-context.md` if it exists in the working directory. Use its ICP, voice, proof points, and words to avoid. Read the positioning canvas supplied as input and check its approval state.

## Inputs

Ask once for everything missing, then wait.

| Input | Required | If missing |
|---|---|---|
| Positioning canvas with approver and date, or approved key claims | Required | Ask and wait. If the canvas is supplied but not approved, mark `PENDING APPROVAL` and stop before channels and copy. |
| Launch date and hard deadlines | Required | Ask and wait. Do not pick a date. |
| Team roles or names for owners | Required | Use role names and mark `[owner to confirm]`; do not invent people. |
| Launch tier, if decided | Optional | Recommend major, minor, or update with a rationale; label it proposed. |
| Budget, channel constraints, and known proof gaps | Optional | Mark unknown constraints `[to verify]`. |

## Steps

1. **Read back the assignment and list gaps.** Restate the product, launch date, canvas version and approver, tier if supplied, and known deadlines. List missing inputs and contradictions, including plan or audience conflicts. Done when the readback and gap list appear before the brief and the approval state is labeled.
2. **Confirm the launch tier.** Choose major, minor, or update. State audience reach, effort level, and risk in one sentence each. If the user supplied a tier, use it; if not, label your choice proposed. Done when the tier and rationale are stated.
3. **Define audience, problem, and trigger.** Name buyer, user, the problem the launch solves, and the event that makes them act. Use buyer words from the canvas. Done when each audience has one problem sentence and one trigger, tied to the canvas.
4. **Write the core message and three supporting points.** One launch sentence plus three supporting points. Each point maps to an approved proof point in the canvas or is marked `[to verify]` with an owner. Do not add a claim the canvas does not support. Done when every supporting point has a proof status and no point is a feature name alone.
5. **Choose channels, assets, owners, and dates.** For each channel, list the asset, owner, publish date, and approval needed. Check dates against weekends, holidays, and approval gates; flag any date that leaves too little time. Done when every row has a channel, asset, owner, date, and approval status.
6. **Build the timeline backward.** List milestones for positioning approval, asset drafts, enablement, copy approval, support handoff, and measurement start. Done when every milestone has a date, owner, and status, counting back from the launch date.
7. **List risks, open decisions, and the readiness handoff.** Give each risk a mitigation and each open decision an owner and needed-by date. Add a readiness table for positioning, brief, copy, enablement, measurement, and proof clearance; mark `Pass` only when evidence exists. Done when no item is marked Pass without evidence and every open item has an owner and date.

## Output format

Return markdown with these sections:

- `## Readback and gaps`
- `## Launch tier and rationale`
- `## Audience and problem`
- `## Core message and supporting points`
- `## Channels and assets` (table: channel, asset, owner, date, approval)
- `## Timeline` (table: milestone, date, owner, status)
- `## Risks and mitigations`
- `## Open decisions` (table: decision, owner, needed by)
- `## Readiness handoff` (table: item, status, owner, due date)

Keep the brief under 800 words. Do not publish or schedule anything.

## Rules

- Do not invent metrics, customers, quotes, dates, owners, budgets, or sources. Mark unknowns `[to verify]`.
- Do not proceed past step 1 while the canvas is missing or marked `PENDING APPROVAL`; stop and ask for approval. An unattended proof run may continue only if the caller explicitly overrides this.
- Every supporting point ties to an approved proof point or `[to verify]`.
- If the launch date leaves less time than the asset list needs, say so in Risks and name the tradeoff instead of cutting work silently.
- Use one name per asset and channel. Prefer plain words from the company context's avoid list.
