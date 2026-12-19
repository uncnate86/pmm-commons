---
name: market-entry-brief
description: Use when deciding whether to enter a new segment or region, and you need a Go, Explore, or Pass call with sized market and entry risks.
---

# Market Entry Brief

## When to use this

Use this skill before positioning work when a company is considering a new segment, region, or both. It produces a one-line recommendation and the brief that supports it. Do not use it for a single feature launch; use `launch-strategy` for that. Do not use it to pick a product.

## Read this first

Read `company-context.md` if it exists in the working directory. Use its current market, ICP, and positioning. Do not carry the current buyer into a new market as validated; every difference is a hypothesis until tested.

## Inputs

Ask for or collect:

- Current market: who buys today, where, and why
- Candidate market: segment, region, or both
- Goal, timeline, and what "worth it" means
- Sourced totals, CRM counts, current pricing, and known constraints

## Steps

1. **Define the market and candidates.** Write the market definition in one sentence with in-scope and out-of-scope boundaries and the current market it is compared against. Done when every plausible candidate segment is listed before one is chosen.
2. **Size TAM, SAM, and SOM.** Build each from a sourced anchor with a formula and labeled inputs; use a range when an input is Assumed; if no sourced total exists, write `Gap: not sized` and say how to get it. Done when every number is Sourced, Assumed, or Gap and no round number is invented.
3. **Score the candidates.** Score each candidate 1 to 5 on market opportunity, pain severity, job fit, underserved status, differentiation, reachability, acquisition ease, proof strength, and expansion potential; mark unscorable criteria Gap and show weighted score, coverage, and evidence confidence. Done when the lead candidate, its driver, its weakness, and its biggest evidence gap are named.
4. **Map the buyer delta.** Compare current and new buyer on role and budget owner, trigger, evaluation process, alternatives, and compliance or procurement needs; say what each difference changes for messaging, product, channel, pricing, or sales motion. Done when every difference has a "so what" and a label.
5. **List constraints.** Name how the company would reach the buyer and whether it can today, plus licenses, data rules, certifications, and procurement barriers. Done when any constraint that blocks entry outright is marked Blocking.
6. **Rank the top three entry risks and make the call.** Rank risks by impact on the decision and give a test for each. Choose Go (sized from a sourced anchor, buyer delta manageable, no blocking constraint), Explore (scores well but confidence is low or a top risk is a Gap; name the test and time), or Pass (fails size, fit, or a blocking constraint). Done when the call is one line and appears first in the output.

## Output format

Return markdown with these sections:

- `**Recommendation: [Go / Explore / Pass].** [One line naming the deciding factor.]`
- `## Inputs and assumptions`
- `## Market definition`
- `## Market size` (table: layer, size or range, formula or source, label)
- `## Candidate scorecard` (table: criterion, score, evidence or Gap, label, and weighted total, coverage, confidence)
- `## Buyer delta` (table: dimension, current buyer, new buyer, what changes, label)
- `## Constraints`
- `## Top three risks and tests`

Keep the output under 900 words.

## Rules

- Do not invent market sizes, account counts, win rates, or customer names. Use Sourced, Assumed, or Gap on every figure.
- A missing figure becomes `Gap: not sized` with a way to get it; never fill it with a plausible round number.
- One call only: Go, Explore, or Pass. Hedged recommendations are not allowed.
- A high attractiveness score does not override a blocking constraint or weak evidence.
