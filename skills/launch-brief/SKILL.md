---
name: launch-brief
description: Use when a release needs a one-page launch brief covering audience, message, channels, timeline, and risks.
---

# Launch Brief

## When to use this

Use this skill when a feature or product is heading to market and the team needs one brief that aligns product, sales, and marketing. Do not use it for the initial positioning work; finish `positioning-canvas` first.

## Read this first

Read `company-context.md` if it exists in the working directory. Use its ICP, voice, and proof points. Also read the positioning canvas supplied as input. If a section is empty, ask the user once and continue.

## Inputs

Ask for or collect:

- Feature or product description
- Positioning canvas (or its key claims)
- Launch date and hard deadlines
- Launch tier, if already decided

## Steps

1. **Set the launch tier.** Pick from major, minor, or update, and state why in one sentence. Done when the tier has a stated audience reach and effort level.
2. **Define the audience and the problem.** Name the buyer, the user, and the problem the launch solves. Done when each audience has one problem sentence and one trigger.
3. **Write the core message.** One sentence for the launch, plus three supporting points, each tied to proof or marked `[to verify]`. Done when no supporting point is a feature name alone.
4. **Choose channels and assets.** List each channel, the asset it needs, the owner, and the publish date. Done when every channel has an owner and a date on or after the launch date.
5. **Build the timeline.** Work backward from the launch date with milestones for assets, enablement, and approval. Done when each milestone has a date and an owner.
6. **List risks and open decisions.** Include dependencies, missing proof, and anything that can slip the date. Done when every risk has a mitigation and every open decision has a decision owner.

## Output format

Return markdown with these sections:

- `## Launch tier and rationale`
- `## Audience and problem`
- `## Core message and supporting points`
- `## Channels and assets` (table: channel, asset, owner, date)
- `## Timeline` (table: milestone, date, owner, status)
- `## Risks and mitigations`
- `## Open decisions` (table: decision, owner, needed by)

Keep the brief under 700 words.

## Rules

- Do not invent metrics, customers, quotes, or sources. Mark unknowns as `[to verify]`.
- If the launch date leaves less time than the asset list needs, say so in Risks instead of cutting quality silently.
- Use one name per asset and channel.
