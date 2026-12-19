---
name: customer-story-engine
description: Use when customer notes or an interview need to become a sourced case study, a customer review pack, and a pre-review audit.
---

# Customer Story Engine

One skill, one install: this bundle runs the voice-of-customer-to-story sequence and carries the three skill instructions it chains.

## Read first

Read these files inside this skill folder in order:

1. `references/voice-of-customer-synthesis.md` before step 1.
2. `references/customer-stories.md` before step 3.
3. `references/ai-pmm-reviewer.md` before step 5.
4. `references/banned-words.md` before writing or rewriting copy.

If `company-context.md` exists in the working directory, read it and use its approved proof points, voice, and words to avoid. Ask once for missing required inputs, then wait.

## Inputs

Collect before starting:

- Customer name or anonymized label, product used, and the result to tell
- Call notes, transcripts, survey comments, approved stats and quotes, permissions, cannot-say list
- Channel, depth (short, standard, deep), customer approver, and words to avoid
- Team roles for owners

## Human checkpoints

- **After step 1:** stop and wait for the PMM or customer lead to confirm the story angle, the allowed proof, and any cannot-say items.
- **After step 5:** stop and wait for approval of the story and the customer review pack before it is sent to the customer.
- Never send the review pack or publish anything. In an unattended proof run only, the caller may override the stops and ask you to mark each checkpoint `PENDING APPROVAL`.

## Steps

1. Run `voice-of-customer-synthesis` per `references/voice-of-customer-synthesis.md` on the notes. Done when findings separate what was said from inference, audience roles are listed, status quo and trigger are named, jobs to be done and exact language are captured, and every quote has a note id and confidence.
2. **Checkpoint 1:** request confirmation of the story angle, allowed proof, and cannot-say items. Done when confirmed with a name and date, or edits returned. Stop until confirmed.
3. Run `customer-stories` per `references/customer-stories.md` using the synthesis and raw notes. Done when the output has stage and depth, a source packet with a source for every fact, a story in the allowed blocks, the customer review pack, and the eight-check quality gate with every open approval named. Missing facts are `[PLACEHOLDER]`; unapproved quotes are `[NEEDS APPROVAL]`.
4. If the customer review pack lacks a named sender or customer approver, mark it `[to verify]`. Done when all open permissions are listed.
5. Run `ai-pmm-reviewer` per `references/ai-pmm-reviewer.md` on the customer story draft (not the customer review pack). Done when the output has the job of the draft, ten-area scorecard, issues by layer with quoted lines, a rewrite that adds no new claims, and remaining evidence gaps.
6. **Checkpoint 2:** request approval of the story and review pack before customer review. Done when approved with a name and date, or edits returned.
7. Collect approvals and gaps into one list. Done when every placeholder, permission, and unproven claim has an owner and next step.

## Output format

Return one markdown file named `customer-story-pack-<id>.md` with these sections in order:

- `## Voice-of-customer synthesis`
- `## Customer story`
- `## Customer review pack and quality gate`
- `## AI PMM review`
- `## Open approvals and gaps` (table: item, status, owner, next step)

Do not save a file unless asked.

## Rules

- Do not invent stats, quotes, customers, speakers, or approvals. Mark unknowns `[PLACEHOLDER]`, `[NEEDS APPROVAL]`, or `[to verify]`.
- Remove customer names and personal data before quoting in the synthesis; use note ids only.
- Respect the cannot-say list in every section.
- Do not send the review pack or publish anything. Stop at both human checkpoints unless an unattended-run override is explicitly given.
