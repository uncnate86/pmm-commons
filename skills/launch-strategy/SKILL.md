---
name: launch-strategy
description: Use when planning a product launch, feature release, beta, or launch post-mortem and you need tier, audience, channels, and timing.
---

# Launch Strategy

## When to use this

Use this skill to plan how a release reaches the market: tier, audience, channels, phases, and learning plan. Do not use it to write final launch copy or to grade readiness; use `launch-brief` and `launch-readiness-check` for those.

## Read this first

Read `company-context.md` if it exists in the working directory. Use its positioning, ICP, and voice. If a section is empty, proceed with a stated assumption and list it under Inputs and assumptions.

## Inputs

Ask for or collect:

- Product or feature description, release date, and availability status
- Audience segments, objective, and success definition
- Existing channels, assets in progress, owners, budget, and constraints

## Steps

1. **Set the release tier and objective.** Choose a tier (major launch, feature release, beta, or update) and one primary objective: awareness, signups, activation, or pipeline. Done when the tier, objective, and one KPI per segment are named with target status.
2. **Choose the audience and sequence.** Name the lead segment and any later segments with the trigger that starts each one. Do not pick a new market without an accepted market-entry decision. Done when every segment has a trigger and its own KPI.
3. **Pick the channel mix.** Fill one to two channels each under Owned (email, blog, community, product), Rented (LinkedIn, YouTube, marketplaces), and Borrowed (podcasts, guest posts, partners). Product Hunt is optional and must be justified by audience. Done when each channel has a role, owner, and reason.
4. **Set the timeline.** Lay out gates from T-30 to T+14 relative to launch day, covering product availability, asset approval, enablement briefing, support handoff, and measurement start. Done when every gate has an owner and a status.
5. **List the asset set and route ownership.** Name the landing page, email, in-product notice, sales one-pager, support macro, and any briefing. Route final copy to a copy owner and readiness scoring to `launch-readiness-check`. Done when every asset has an owner and a readiness status.
6. **Plan post-launch learning.** Set a 7-day and 30-day review with the KPIs to read, one decision each review informs, and a post-mortem question list. Done when both review dates and owners are set.

## Output format

Return markdown with these sections:

- `## Launch summary` (tier, objective, launch date)
- `## Audience and KPIs` (table: segment, lead or later, trigger, KPI, target status)
- `## Channel plan` (table: channel, type Owned/Rented/Borrowed, role, owner, reason)
- `## Timeline` (table: date, gate, owner, status)
- `## Assets and owners` (table: asset, owner, readiness)
- `## Risks and open decisions`
- `## Post-launch review` (7-day and 30-day)

Keep the output under 900 words.

## Rules

- Do not invent dates, budgets, targets, or channel performance. Mark unknowns as `[to verify]`.
- Do not make Product Hunt or any directory a default part of every launch; justify it by audience.
- Do not claim a channel drives signups without evidence; label expectations as hypotheses.
- Keep one primary objective; list secondary gains separately.
