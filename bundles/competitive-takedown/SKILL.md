---
name: competitive-takedown
description: Use when a competitor or alternative needs a sourced profile, a teardown brief, and a refreshed sales battlecard for a launch or enablement review.
---

# Competitive Takedown

One skill, one install: this bundle runs the evidence-to-battlecard sequence and carries the three skill instructions it chains.

## Read first

Read these files inside this skill folder in order:

1. `references/competitor-profiling.md` before step 1.
2. `references/competitive-teardown.md` before step 3.
3. `references/battlecard-refresh.md` before step 5.
4. `references/banned-words.md` before writing customer-facing lines.

If `company-context.md` exists in the working directory, read it and use its ICP, positioning, and approved proof. Ask once for missing required inputs, then wait.

## Inputs

Collect before starting:

- Competitor or alternative name, scope, date window, and intended use
- Public sources: pricing pages, docs, release notes, reviews, announcements
- Our ICP, positioning, proof points, and known objections
- Existing battlecard and win/loss notes when available

## Human checkpoints

- **After step 3:** stop and wait for the account owner to confirm facts and material claims before the battlecard.
- **After step 5:** stop and wait for enablement or sales lead approval of the battlecard.
- Never publish, share externally, or schedule anything. In an unattended proof run only, the caller may override the stops and ask you to mark each checkpoint `PENDING APPROVAL`.

## Steps

1. Run `competitor-profiling` per `references/competitor-profiling.md`. Done when the profile has mode and scope, evidence types and dates, normalized comparison, change register, and evidence gaps with owners.
2. If our positioning or proof is missing, mark those gaps for the teardown; do not invent our claim. Done when every section names the evidence it relies on.
3. Run `competitive-teardown` per `references/competitive-teardown.md` using the profile. Done when the teardown has an executive summary, evidence log, competitor claims with fact or inference labels, where they compete with us, implications, and open gaps.
4. **Checkpoint 1:** request confirmation of facts and material claims. Done when confirmed with a name and date, or edits returned. Stop until confirmed.
5. Run `battlecard-refresh` per `references/battlecard-refresh.md` using the teardown, our approved positioning and proof, and any win/loss notes. Done when the snapshot has a date and evidence window, their pitch, where we win, objections with talk tracks, proof citations, and gaps.
6. **Checkpoint 2:** request approval of the battlecard. Done when approved with a name and date, or edits returned.
7. Collect evidence gaps and owners into one list, including unverified customer-reported claims. Done when every gap has an owner and next check.

## Output format

Return one markdown file named `competitive-pack-<competitor>.md` with these sections in order:

- `## Competitor profile`
- `## Competitive teardown`
- `## Battlecard refresh` (approved version, with approver and date)
- `## Evidence gaps and owners` (table: gap, why it matters, owner, next check)

Do not save a file unless asked.

## Rules

- Do not invent features, pricing, customers, revenue, or competitor positions. Mark unknowns `[to verify]` or Gap.
- Do not treat an announcement as availability; label beta, limited access, and withdrawn capabilities.
- Do not claim a competitor lacks a capability because a page omits it. Use only the material's own words and label customer-reported evidence.
- Do not write private or confidential competitor information into the pack.
- Stop at both human checkpoints unless an unattended-run override is explicitly given.
