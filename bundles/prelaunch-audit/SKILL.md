---
name: prelaunch-audit
description: Use when a launch announcement, email, or landing page is drafted and you need a readiness audit, a messaging audit, and a quality review before it ships.
---

# Pre-Launch Audit

One skill, one install: this bundle runs the pre-launch audit sequence and carries the three skill instructions it chains.

## Read first

Read these files inside this skill folder in order:

1. `references/launch-readiness-check.md` before step 1.
2. `references/messaging-house-check.md` before step 3.
3. `references/ai-pmm-reviewer.md` before step 4.
4. `references/banned-words.md` before writing or rewriting copy.

If `company-context.md` exists in the working directory, read it and use its approved proof, voice, and words to avoid. Ask once for missing required inputs, then wait. Do not run the audit without a draft to review; ask for it.

## Inputs

Collect before starting:

- Product or feature, launch date, tier, audience, and desired customer action
- Full draft copy for the announcement, email, or landing page
- Approved positioning or message house, cleared proof points, launch checklist, and cannot-say list
- Team roles for owners

## Human checkpoints

- **After step 1:** stop and wait for the launch owner to confirm blockers, owners, and due dates.
- **After step 5:** stop and wait for approval of the consolidated fix list and rewrite before anything is scheduled.
- Never publish, send, or schedule anything. In an unattended proof run only, the caller may override the stops and ask you to mark each checkpoint `PENDING APPROVAL`.

## Steps

1. Run `launch-readiness-check` per `references/launch-readiness-check.md` for the launch. Done when the output has the gate table with statuses and evidence, blockers with an owner and due date, and a Go / Go with conditions / No-go call with conditions.
2. **Checkpoint 1:** request confirmation of blockers, owners, and due dates. Done when confirmed with a name and date, or edits returned. Stop until confirmed.
3. Run `messaging-house-check` per `references/messaging-house-check.md` on the draft against the approved message house. If no message house exists, use approved positioning as the reference and label that substitution. Done when the verdict is Publishable, Needs fixes, or Blocked, with a claim map, quoted scorecard evidence, a rewrite that changes no more than 10% of words, and an issue table.
4. Run `ai-pmm-reviewer` per `references/ai-pmm-reviewer.md` on the same draft. Done when the output has the job statement, ten-area scorecard, issues by layer with quoted lines, a rewrite that adds no new claims, and remaining evidence gaps.
5. **Checkpoint 2:** request approval of the consolidated fix list and rewrites. Done when approved with a name and date, or edits returned.
6. Collect gaps and owners into one list. Done when every unproven claim, missing gate, and open approval has an owner and next date.

## Output format

Return one markdown file named `prelaunch-audit-pack-<id>.md` with these sections in order:

- `## Launch readiness audit`
- `## Messaging audit`
- `## AI PMM review`
- `## Consolidated fix list and owners` (table: fix, source audit, owner, due date)

Do not save a file unless asked.

## Rules

- Do not invent metrics, customers, quotes, or approvals; mark unknowns `[to verify]` or a bracketed gap.
- Do not rewrite a claim into a stronger claim to make it pass. Flag it for proof instead.
- Do not count an open readiness gate as Pass because the copy reads well.
- Stop at both human checkpoints unless an unattended-run override is explicitly given.
