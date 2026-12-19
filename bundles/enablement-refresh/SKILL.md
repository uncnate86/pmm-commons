---
name: enablement-refresh
description: Use when sales calls and win/loss notes need to become an objection library, a sales narrative deck outline, and a ready discovery call plan.
---

# Enablement Refresh

One skill, one install: this bundle runs the evidence-to-enablement sequence and carries the three skill instructions it chains.

## Read first

Read these files inside this skill folder in order:

1. `references/objection-intelligence.md` before step 1.
2. `references/sales-narrative-deck.md` before step 3.
3. `references/discovery-call-prep.md` before step 5.
4. `references/banned-words.md` before writing sales copy or talk tracks.

If `company-context.md` exists in the working directory, read it and use its ICP, competitors, approved proof, and words to avoid. Ask once for missing required inputs, then wait.

## Inputs

Collect before starting:

- Product or feature, ICP, buying roles, and sales motion
- Buyer call notes, win/loss notes, and current objections (label buyer-reported vs seller-reported)
- Approved positioning, proof points, and current sales assets
- Demo areas and pricing motion

## Human checkpoints

- **After step 3:** stop and wait for the sales or enablement lead to confirm the objection priorities and narrative audience before the discovery plan.
- **After step 5:** stop and wait for enablement approval of all three outputs.
- Never publish or schedule anything. In an unattended proof run only, the caller may override the stops and ask you to mark each checkpoint `PENDING APPROVAL`.

## Steps

1. Run `objection-intelligence` per `references/objection-intelligence.md` on the supplied records. Done when buyer and seller evidence are separated, every objection has evidence and a category, frequency, severity, and confidence are ranked on separate axes, and gaps have owners.
2. If the sample is too small or has no buyer evidence, say so and label conclusions as hypotheses. Done when the limitation appears in the output.
3. Run `sales-narrative-deck` per `references/sales-narrative-deck.md` using approved positioning, buyer pains, and the top two objections. Done when the outline has audience and motion, core narrative, slide messages with talk tracks and proof placeholders, a demo moment, recap, CTA, and appendix.
4. **Checkpoint 1:** request confirmation of objection priorities and audience. Done when confirmed with a name and date, or edits returned. Stop until confirmed.
5. Run `discovery-call-prep` per `references/discovery-call-prep.md` for the next call persona using the top objection and deck insight. Done when the call card has a lead hypothesis and fallback with labels, a timed question plan with open questions, a fast disqualify line, a sourced edge or gap, and an outcome prompt.
6. **Checkpoint 2:** request approval of the objection library, narrative outline, and call plan. Done when approved with a name and date, or edits returned.
7. Collect gaps and owners into one list. Done when every unproven claim or missing input has an owner and next question.

## Output format

Return one markdown file named `enablement-pack-<id>.md` with these sections in order:

- `## Objection library` (evidence table and prioritization)
- `## Sales narrative deck` (outline and demo moment)
- `## Discovery call plan` (call card, hypotheses, question plan)
- `## Gaps and owners` (table: gap, why it matters, owner, next question)

Do not save a file unless asked.

## Rules

- Do not invent customer wording, proof, frequencies, deal outcomes, or prices. Mark unknowns `[to verify]`.
- Separate buyer evidence from seller summaries; never count seller hearsay as a buyer objection.
- Do not change pricing, packaging, or positioning for the partnership or deck; route conflicts to the owner.
- Stop at both human checkpoints unless an unattended-run override is explicitly given.
