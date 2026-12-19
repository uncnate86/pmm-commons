---
name: release-update-kit
description: Use when internal release notes need to become a customer update, a channel plan, and a PMM review before the release ships.
---

# Release Update Kit

One skill, one install: this bundle runs the release-to-update sequence and carries the three skill instructions it chains.

## Read first

Read these files inside this skill folder in order:

1. `references/product-communications.md` before step 1.
2. `references/release-notes-to-customer-update.md` before step 3.
3. `references/ai-pmm-reviewer.md` before step 4.
4. `references/banned-words.md` before writing or rewriting copy.

If `company-context.md` exists in the working directory, read it and use its approved proof, voice, and words to avoid. Ask once for missing required inputs, then wait. Do not run without release notes or feature details to source from.

## Inputs

Collect before starting:

- Internal release notes or feature details, availability date and stage, affected customers, and desired action
- Approved positioning, messages, proof, screenshots, docs, and cannot-say list
- Channels, owners, length limits, and approval steps
- Team roles for owners

## Human checkpoints

- **After step 1:** stop and wait for the release owner to confirm audience, channel plan, and availability stage.
- **After step 5:** stop and wait for approval of the customer update and review.
- Never publish, send, or schedule anything. In an unattended proof run only, the caller may override the stops and ask you to mark each checkpoint `PENDING APPROVAL`.

## Steps

1. Run `product-communications` per `references/product-communications.md` for the release. Done when the plan names the audience, objective, approved messages, channels and timing, approval chain, and risks, with announced, beta, limited access, and roadmap items labeled separately.
2. **Checkpoint 1:** request confirmation of the audience, channel plan, and availability stage. Done when confirmed with a name and date, or edits returned. Stop until confirmed.
3. Run `release-notes-to-customer-update` per `references/release-notes-to-customer-update.md` using the release notes and confirmed plan. Done when the update is channel-ready, keeps only customer-relevant details, replaces internal jargon and ticket ids, states availability and required action, and lists source notes and open items.
4. Run `ai-pmm-reviewer` per `references/ai-pmm-reviewer.md` on the customer update. Done when the output has the job statement, ten-area scorecard, issues by layer with quoted lines, a rewrite that adds no new claims, and remaining evidence gaps.
5. **Checkpoint 2:** request approval of the customer update and review. Done when approved with a name and date, or edits returned.
6. Collect open approvals and gaps into one list. Done when every unverified date, feature claim, and missing approval has an owner and next step.

## Output format

Return one markdown file named `release-update-pack-<id>.md` with these sections in order:

- `## Product communications plan`
- `## Customer update`
- `## AI PMM review`
- `## Open approvals and owners` (table: item, status, owner, next step)

Do not save a file unless asked.

## Rules

- Do not invent features, dates, limits, prices, or proof. Mark unknowns `[to verify]` or a bracketed gap.
- Do not describe a beta or limited-access feature as generally available. Do not promise roadmap dates.
- Do not carry internal ticket ids, codenames, or team jargon into customer-facing copy.
- Stop at both human checkpoints unless an unattended-run override is explicitly given.
