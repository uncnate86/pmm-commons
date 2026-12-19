---
name: analyst-briefing-kit
description: Use when preparing for an analyst briefing and you need a sourced competitor profile, a communications plan, and a briefing pack for one date.
---

# Analyst Briefing Kit

One skill, one install: this bundle runs the analyst-briefing sequence and carries the three skill instructions it chains.

## Read first

Read these files inside this skill folder in order:

1. `references/competitor-profiling.md` before step 1.
2. `references/product-communications.md` before step 3.
3. `references/analyst-briefing-prep.md` before step 4.
4. `references/banned-words.md` before writing briefing lines or messages.

If `company-context.md` exists in the working directory, read it and use its ICP, competitors, approved proof, and voice. Ask once for missing required inputs, then wait.

## Inputs

Collect before starting:

- Analyst firm, analyst role, topic, format, briefing date, and what success looks like
- Product, approved positioning, shareable roadmap highlights, proof, embargo rules, and cannot-say list
- Public competitor evidence and sources, plus gaps you cannot access
- Team roles for owners and approvals

## Human checkpoints

- **After step 1:** stop and wait for the briefing owner to confirm competitor facts and material claims.
- **After step 4:** stop and wait for approval of the communications plan and analyst briefing prep.
- Never send materials to an analyst, publish, or schedule anything. In an unattended proof run only, the caller may override the stops and ask you to mark each checkpoint `PENDING APPROVAL`.

## Steps

1. Run `competitor-profiling` per `references/competitor-profiling.md` for the briefing scope. Done when the output has mode and scope, evidence types and dates, normalized comparison, change register, and five evidence gaps with owners.
2. **Checkpoint 1:** request confirmation of competitor facts and material claims. Done when confirmed with a name and date, or edits returned. Stop until confirmed.
3. Run `product-communications` per `references/product-communications.md` for the briefing context. Done when the plan has audience, objective, approved narrative and messages, channels and timing, approval chain, and risks. Label announced, beta, limited access, and roadmap items separately.
4. Run `analyst-briefing-prep` per `references/analyst-briefing-prep.md` using the confirmed profile and the communications plan. Done when the prep has objectives, audience and context, ten-minute narrative arc or briefing structure, proof points, likely questions with sourced answers, and risks with owners.
5. **Checkpoint 2:** request approval of the communications plan and briefing prep. Done when approved with a name and date, or edits returned.
6. Collect gaps and owners into one list. Done when every unverified claim, missing source, and open approval has an owner and next step.

## Output format

Return one markdown file named `analyst-briefing-pack-<id>.md` with these sections in order:

- `## Competitor profile`
- `## Product communications plan`
- `## Analyst briefing prep`
- `## Gaps and approvals` (table: item, status, owner, next step)

Do not save a file unless asked.

## Rules

- Do not invent features, pricing, roadmap dates, customers, or analyst opinions. Mark unknowns `[to verify]` or a bracketed gap.
- Do not treat an announcement as general availability; label announced, beta, limited access, and roadmap separately.
- Do not include embargoed or confidential material in the pack unless the user marks it shareable with the analyst.
- Stop at both human checkpoints unless an unattended-run override is explicitly given.
