---
name: competitive-teardown
description: Use when you need a competitor teardown from public evidence for a battlecard, launch, or sales enablement review.
---

# Competitive Teardown

## When to use this

Use this skill when a competitor makes a move and you need a brief that separates evidence from guesswork. Do not use it for win/loss analysis; use `win-loss-synthesizer` for your own deals.

## Read this first

Read `company-context.md` if it exists in the working directory. Use its ICP, competitors, and positioning to frame implications. If a section is empty, ask the user once and continue.

## Inputs

Ask for or collect:

- Competitor name
- Public evidence: pricing page text, release notes, docs, job posts, conference notes, or call notes with the date
- Our product summary or positioning canvas

## Steps

1. **Inventory the evidence.** List every source the user supplied, with date and type. Done when each source has a date and no source is invented.
2. **Extract claims by category.** Sort what the competitor says they do into pricing, product, audience, and go-to-market. Done when every claim cites a source line or is marked `[to verify]`.
3. **Separate fact from inference.** For each claim, mark it Fact (stated in the source) or Inference (your read). Done when no inference is written as fact.
4. **Compare with our positioning.** Note where the competitor matches our wedge, where they ignore it, and where they are stronger. Done when each comparison names a specific capability or proof point.
5. **Write implications.** For each finding, state what it changes for sales, product, or messaging. Done when each implication names an owner and a next action.
6. **List open questions.** Write the questions to ask sales or product before the brief is used externally. Done when every question is testable and does not assume data.

## Output format

Return markdown with these sections:

- `## Executive summary` (five bullets or fewer)
- `## Evidence log` (table: source, date, type, link or file)
- `## Competitor claims` (table: category, claim, fact or inference, source)
- `## Where they compete with us`
- `## Implications and owners` (table: finding, implication, owner, next action)
- `## Open questions`

Keep the brief under 900 words.

## Rules

- Do not invent metrics, customers, quotes, or sources. Mark unknowns as `[to verify]`.
- Never present an inference as a fact. Label it.
- Use only public or user-supplied evidence. Do not guess at private information.
- If the evidence is older than 90 days, say so at the top.
