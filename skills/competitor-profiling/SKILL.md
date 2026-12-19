---
name: competitor-profiling
description: Use when you need a sourced competitor profile, an alternative landscape, or a verified view of what changed since a dated baseline.
---

# Competitor Profiling

## When to use this

Use this skill to establish sourced facts about a named competitor, map the alternatives buyers consider, or verify what changed since the last profile. Do not use it to pick positioning or write a battlecard; route those to `positioning-canvas` and `battlecard-refresh`.

## Read this first

Read `company-context.md` if it exists in the working directory. Use its ICP, category, and competitors. If a section is empty, ask once and continue.

## Inputs

Ask for or collect:

- The named competitor, alternative landscape question, or change question
- Public URLs, pricing pages, docs, release notes, and supplied research
- A dated baseline profile when checking changes

## Steps

1. **Choose the mode and scope.** Pick competitive landscape, entity profile, or competitive signals. Name the scope, geography, period, and intended use. Done when the mode and scope appear in one line; ask only for missing facts that change the work.
2. **Collect evidence with type and date.** Distinguish competitor-authored claims, documented behavior, direct verification, and customer-reported experience. Treat copies of one announcement as one signal. Done when every evidence row carries source URL, date, type, and verification status.
3. **Separate facts from inference.** Label every statement Sourced, Assumed, or Gap. Do not infer absence from an omitted feature or an inaccessible page. Done when inferences are labeled and counter-evidence is listed.
4. **Normalize the comparison.** Compare equivalent tiers, versions, currencies, billing periods, and regions; for a landscape, state the inclusion rationale for each alternative. Done when the comparison table notes its normalization and exclusions.
5. **Check changes against the baseline.** Record each dated delta, its materiality, and the fields it affects. Do not treat competitor presence in a deal as proof of loss. Done when the change register states the baseline date and the evidence for each change.
6. **Write the profile and gaps.** Cover positioning claim, buyer served, pricing and terms, capabilities with evidence, strengths, limits, implications for us, and the top five evidence gaps with owner and next check. Done when every implication ties to a labeled fact and no strategy is approved in the output.

## Output format

Return markdown with these sections:

- `## Inputs and assumptions`
- `## Mode and scope`
- `## Profile` or `## Landscape comparison` (table: dimension, evidence, source, date, label)
- `## Change register` (table: change, baseline date, evidence, materiality, affected fields)
- `## Evidence gaps` (top five: gap, why it matters, owner, next check)
- `## Handoffs` (battlecard, positioning, objection library, win/loss)

Keep the output under 900 words.

## Rules

- Do not invent features, pricing, customers, revenue, traffic, or market positions. Mark unknowns as `[to verify]` or Gap.
- Ratings, traffic estimates, and review counts do not verify revenue or customer totals.
- Announcement is not availability; label beta, limited access, and withdrawn capabilities.
- Never recommend our price, positioning, or response action; surface evidence for the owner.
