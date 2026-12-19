---
name: message-house
description: Use when existing positioning needs to be formatted as a one-page message house with a roof and up to three value pillars.
---

# Message House

## When to use this

Use this skill to turn positioning that already exists into a scannable message house for sales, leadership, or onboarding. Do not use it to build positioning or choose differentiators; run `positioning-canvas` first.

## Read this first

Read `company-context.md` if it exists in the working directory. Use its product, ICP, proof points, and voice. If positioning is thin, stop and ask for the positioning statement and named differentiators before building.

## Inputs

Ask for or collect:

- Positioning statement, tagline, short and long descriptions
- Up to three named differentiators or value pillars
- Proof points and customer examples with sources
- Target audience, user persona, and buyer persona

## Steps

1. **Confirm the source.** Name where each field came from and flag conflicts between company context and pasted positioning. Done when the deliverable header lists one source version and notes any conflict in one line.
2. **Run the gap check.** Mark every roof and pillar field with no traceable source as `[MISSING: what is needed]`; replace placeholder text such as "xx%" or "[customer]" the same way. Done when no invented copy fills a gap.
3. **Build the roof.** Fill the fields in this order: product name, tagline, use case, short description (25 words or fewer), long description (150 words or fewer), positioning statement, key features used, benefits (up to five), target audience, user persona, buyer persona. Done when descriptions pass their word limits and multi-item cells use `•` bullets with `<br>` line breaks.
4. **Select the pillars.** Pull candidates from the supplied differentiators and cap at three; if more than three credible candidates exist, ask the user to rank or merge them. Done when three or fewer pillars are chosen with no silent cut.
5. **Build the pillars table.** For each pillar, fill key value, promise, customer pain, product promise, product proof points, and customer examples. Done when every proof point and example cites its source or is marked `[MISSING]`.
6. **Assemble the deliverable.** Put one punch list of every `[MISSING]` field at the end. Done when the roof and pillar tables are complete, labels use Sourced, Assumed, or Gap, and the output is under 900 words.

## Output format

Return markdown with these sections:

- `## Roof` (field / value table)
- `## Value pillars` (one column per pillar, max three)
- `## Still needed` (omit when empty; list each `[MISSING]` field and what fills it)

Keep the output under 900 words.

## Rules

- Do not invent facts, numbers, quotes, proof points, or customer examples. Mark gaps as `[MISSING]`.
- Do not create or change positioning; this skill formats existing positioning only.
- Cap value pillars at three.
- Keep sentences short and active. No filler adjectives.
