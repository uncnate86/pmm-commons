---
name: positioning-canvas
description: Use when turning product and competitor research into a positioning canvas for a launch, pitch, or messaging review.
---

# Positioning Canvas

## When to use this

Use this skill when you need one page that settles who a product is for, what category it competes in, and why buyers should pick it. Do not use it for a full messaging framework or launch plan; use `launch-brief` or `messaging-house-check` after this.

## Read this first

Read `company-context.md` if it exists in the working directory. Use its ICP, competitors, voice, and proof points. If a section is empty, ask the user once and continue with what you have.

## Inputs

Ask for or collect:

- A product description
- Three competitors, by name or description
- At least one customer proof point (metric, quote, or referenceable outcome)
- The primary alternative buyers use today, including "do nothing"

## Steps

1. **Fix the buyer and the trigger.** Name the primary segment and the event that makes them search. Done when the segment fits in one sentence and the trigger is a real event, not a trait.
2. **Name the category and the alternative.** Pick the category buyers already budget for, and name what they use today if your product did not exist. Done when the canvas states both in one line each.
3. **Write the wedge.** State the one thing the product does that the category leader cannot claim. Done when the claim is specific enough to be falsifiable and cites a proof point or is marked `[to verify]`.
4. **Draft the positioning statement.** Use the form: For <segment> who <trigger>, <product> is a <category> that <wedge>. Unlike <alternative>, we <difference>. Done when every blank is filled and no sentence uses filler words.
5. **List proof and gaps.** Map each claim in the canvas to a proof point, or mark it `[to verify]` with the owner and question to answer. Done when every claim has a status and no invented metrics appear.
6. **Stress-test against the competitors.** For each competitor, write one sentence on why the buyer would still pick them, then answer it. Done when each objection has a response grounded in the canvas.

## Output format

Return markdown with these sections:

- `## Buyer and trigger`
- `## Category and alternative`
- `## Wedge`
- `## Positioning statement`
- `## Proof and gaps` (table: claim, proof or `[to verify]`, owner)
- `## Competitor objections and responses`

Keep the whole canvas under 600 words.

## Rules

- Do not invent metrics, customers, quotes, or sources. Mark unknowns as `[to verify]`.
- Quote the evidence you used when you cite a source.
- Keep the user's words where they are precise; replace vague adjectives.
- If the inputs contradict each other, list the conflict at the top and ask which one wins.
