---
name: objection-intelligence
description: Use when recurring buyer objections need to be discovered, classified, prioritized, and traced to sales or customer evidence.
---

# Objection Intelligence

## When to use this

Use this skill when you have sales calls, win/loss notes, or customer feedback and need a sourced objection library the team can act on. Do not use it to write final rep talk tracks; route those to a sales enablement owner after the library is built.

## Read this first

Read `company-context.md` if it exists in the working directory. Use its ICP, competitors, proof points, and words to avoid. If a section is empty, ask once and continue.

## Inputs

Ask for or collect:

- Call notes, win/loss notes, CRM notes, security reviews, or review feedback
- Persona, segment, and funnel stage for each record when known
- Current approved responses and proof points, if any

## Steps

1. **Set scope and sample size.** Define the period and count records by source type (buyer call, seller summary, survey, review). Done when seller-only reports are labeled as seller evidence, not buyer evidence, and the denominator is stated.
2. **Capture each objection.** Record exact language, source type and date, persona, segment, stage, category, frequency, severity, current response, proof, confidence, and gap. Done when every row has those fields or a labeled Gap.
3. **Classify the objections.** Assign one primary category: capability, competitor, status quo, price, ROI, security, compliance, implementation, integration, procurement, trust and proof, timing, or organizational change. Done when every row has one category and a reason if the category is unusual.
4. **Prioritize on three axes.** Rank frequency, severity and deal impact, and confidence separately. Done when the ranking shows a rare deal blocker above a frequent low-impact concern when the evidence supports it.
5. **Flag conflicts and gaps.** Note opposing evidence, contexts where the same phrase means different things, and missing proof. Done when each conflict or gap has an owner.
6. **Publish the library and handoff.** Keep a version date and evidence links; route response writing to sales enablement and repeated positioning issues to the positioning owner. Done when the table, prioritization rationale, and handoffs are complete.

## Output format

Return markdown with these sections:

- `## Inputs and assumptions`
- `## Scope and sample` (table: source type, records, share, label)
- `## Objection library` (table: id, objection in buyer words, source and date, persona/segment/stage, category, frequency, severity, confidence, current response/proof, gap and owner)
- `## Prioritization` (top five with rationale)
- `## Conflicts and gaps`
- `## Handoffs`

Keep the output under 900 words.

## Rules

- Do not invent customer wording, proof, frequencies, or deal outcomes. Mark unknowns as `[to verify]`.
- Never treat mention count alone as deal impact.
- Do not present an unapproved response as approved.
- Quote buyer language verbatim from the supplied records; do not polish it.
