---
name: category-narrative-sprint
description: Use when a product needs a category point of view, a message house built on it, and an independent check of the message house against its requirements.
---

# Category Narrative Sprint

One skill, one install: this bundle runs the category-to-message-house sequence and carries the three skill instructions it chains.

## Read first

Read these files inside this skill folder in order:

1. `references/category-point-of-view.md` before step 1.
2. `references/message-house.md` before step 3.
3. `references/output-quality-check.md` before step 4.
4. `references/banned-words.md` before writing or rewriting copy.

If `company-context.md` exists in the working directory, read it and use its audience, competitors, approved proof, and voice. Ask once for missing required inputs, then wait.

## Inputs

Collect before starting:

- Product description, audience roles, company size, and current category or buyer labels
- Practitioner pains and exact words, leader-level business consequences, alternatives, and market shift evidence
- Proof, customer language, existing content, channels, and claims to avoid
- Team roles for owners

## Human checkpoints

- **After step 1:** stop and wait for the category owner to approve the point of view, the category choice, and the narrative.
- **After step 4:** stop and wait for approval of the message house and the quality check fixes.
- Never publish or schedule anything. In an unattended proof run only, the caller may override the stops and ask you to mark each checkpoint `PENDING APPROVAL`.

## Steps

1. Run `category-point-of-view` per `references/category-point-of-view.md`. Done when the output has the problem to own, practitioner truth and leader urgency, market shift that passes the without-our-product test, label audit table, category strategy with rejected options, narrative with Sourced/Assumed/Gap labels, content pillars and distribution, measurement plan, and three pressure tests.
2. **Checkpoint 1:** request approval of the point of view, category choice, and narrative. Done when approved with a name and date, or edits returned. Stop until approved.
3. Run `message-house` per `references/message-house.md` using the approved point of view. Done when the roof fields are complete, descriptions meet their word limits, no more than three pillars are used, and every gap is marked `[MISSING]`.
4. Run `output-quality-check` per `references/output-quality-check.md` on the message house against the message house requirements. Done when every requirement has a PASS, FAIL, or UNVERIFIABLE row with quoted evidence and the failed rows have a fix. Do not mark an unproven claim Pass.
5. **Checkpoint 2:** request approval of the message house and fixes. Done when approved with a name and date, or edits returned.
6. Collect gaps and owners into one list. Done when every `[MISSING]` field, failed check, and unproven claim has an owner and next question.

## Output format

Return one markdown file named `category-narrative-pack-<id>.md` with these sections in order:

- `## Category point of view`
- `## Message house`
- `## Output quality check`
- `## Gaps and owners` (table: gap, why it matters, owner, next question)

Do not save a file unless asked.

## Rules

- Do not invent customer quotes, market sizes, proof, or category claims. Use Sourced, Assumed, Gap, or `[to verify]`.
- Do not change the category strategy inside the message house; route conflicts back to the category section.
- Do not mark the house Pass because the copy sounds clear; quote the requirement and the line that meets it.
- Stop at both human checkpoints unless an unattended-run override is explicitly given.
