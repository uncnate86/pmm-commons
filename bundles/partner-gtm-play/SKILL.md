---
name: partner-gtm-play
description: Use when planning a co-marketing, channel, or joint launch partnership and you need a partner plan, a launch plan, and a metrics scorecard with bilateral approvals.
---

# Partner Go-to-Market Play

One skill, one install: this bundle runs the partner-to-launch sequence and carries the three skill instructions it chains.

## Read first

Read these files inside this skill folder in order:

1. `references/partner-marketing.md` before step 1.
2. `references/launch-strategy.md` before step 3.
3. `references/pmm-metrics.md` before step 4.
4. `references/banned-words.md` before writing joint copy.

If `company-context.md` exists in the working directory, read it and use its positioning, ICP, approved proof, and voice. Ask once for missing required inputs, then wait. Joint claims need approval from both parties; never assume it.

## Inputs

Collect before starting:

- Partner name, partnership type, business objective, and target audience
- Evidence of audience overlap, mutual value, partner capability, and each party's contribution
- Approved claims from both parties, approvers at both parties, budget, dates, constraints
- Shared offer, channels, owners, and the one shared success metric

## Human checkpoints

- **After step 1:** stop and wait for the partnership owner to confirm evidence labels, claim status, and approvers at both parties.
- **After step 4:** stop and wait for approval of the partner plan, joint launch plan, and metrics scorecard.
- Never publish, contact the partner, or schedule anything. In an unattended proof run only, the caller may override the stops and ask you to mark each checkpoint `PENDING APPROVAL`.

## Steps

1. Run `partner-marketing` per `references/partner-marketing.md`. Done when the output names objective and partnership type, audience overlap evidence with Sourced/Assumed/Gap labels, party contributions, joint narrative claim table with both parties' approval status, offer/CTA/distribution/sales motion with owners, assets with draft dates and bilateral approvers, measurement and learning, and risks and evidence gaps.
2. **Checkpoint 1:** request confirmation of evidence labels, claim status, and approvers. Done when confirmed with a name and date, or edits returned. Stop until confirmed.
3. Run `launch-strategy` per `references/launch-strategy.md` for the joint launch. Done when the output has tier, objective, launch date, audience and KPI table, channel plan with Owned/Rented/Borrowed roles and owners, T-30 to T+14 timeline gates with status, asset owners and readiness, risks, and 7-day and 30-day reviews. Do not add a new market segment without an accepted market-entry decision.
4. Run `pmm-metrics` per `references/pmm-metrics.md` for the partnership or joint launch. Use the shared success metric from step 1 as the candidate North Star and keep the partner's own reporting needs visible. Done when the output has business game, one North Star with definition/current/target/owner, 3 to 5 input metrics, an 8 to 16 metric scorecard, sprawl and ownership check, and review cadence.
5. **Checkpoint 2:** request approval of the partner plan, joint launch plan, and metrics scorecard. Done when approved with a name and date, or edits returned.
6. Collect gaps and approvals into one list. Done when every unverified claim, missing bilateral approval, and unowned metric has an owner and next step.

## Output format

Return one markdown file named `partner-gtm-pack-<partner>.md` with these sections in order:

- `## Partner plan`
- `## Joint launch plan`
- `## Metrics scorecard`
- `## Gaps and approvals` (table: item, status, owner, next step)

Do not save a file unless asked.

## Rules

- Do not invent audience overlap, joint customers, partner claims, budgets, dates, or approvals. Mark unknowns `[to verify]` or Gap.
- Do not mark a joint claim approved unless the user confirms both parties approved it; keep `DRAFT / REQUIRES APPROVAL` until then.
- Do not change our positioning or the partner's claims to make the offer look stronger; route conflicts to the owner.
- Stop at both human checkpoints unless an unattended-run override is explicitly given.
