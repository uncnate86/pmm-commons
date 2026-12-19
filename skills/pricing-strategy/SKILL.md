---
name: pricing-strategy
description: Use when setting or revising SaaS pricing, packaging, tiers, or the value metric customers are charged for.
---

# Pricing Strategy

## When to use this

Use this skill when you need a recommendation on what to charge, how to package tiers, or which value metric to price on. Do not use it for pricing page layout or checkout conversion; use a web conversion review for that.

## Read this first

Read `company-context.md` if it exists in the working directory. Use its product, ICP, competitors, and proof points. If a section is empty, ask once and continue.

## Inputs

Ask for or collect:

- Business model, current pricing, target market, and sales motion
- Value delivered and alternatives customers consider
- Current conversion, ARPU, churn, and pricing feedback
- Goal: growth, revenue, or profit, and market direction (upmarket or downmarket)

## Steps

1. **Confirm the context and goal.** Restate the product type, current pricing, target segment, motion, and goal. Done when each line is either supplied or marked `[to verify]`.
2. **Choose the value metric.** Test candidates (per seat, usage, record, feature, flat fee) with one question: as a customer uses more of this metric, do they get more value? Done when one primary metric has a rationale and a stated gaming risk.
3. **Design the tier structure.** Build Good, Better, and Best tiers (or two tiers plus custom) with target buyer, included features, limits, and support level. Done when every tier states what changes from the tier below.
4. **Set a price range.** Anchor the floor at the next-best alternative and the ceiling at perceived value; list the evidence needed for willingness to pay. Done when each price point is labeled Sourced or Hypothesis, with the evidence needed to confirm it.
5. **Stress-test the packaging.** Check upgrade path, free-plan cannibalization, annual vs. monthly, and the risk of a missing tier. Done when at least three risks have a mitigation or a test.
6. **Write the validation plan and page inputs.** Name research methods (customer interviews, Van Westendorp, max-diff, price tests), the decision each informs, and the pricing page rows to change. Done when each method has a sample and a decision owner.

## Output format

Return markdown with these sections:

- `## Recommendation summary` (three bullets or fewer)
- `## Context and assumptions`
- `## Value metric` (chosen metric, rationale, risk)
- `## Tier structure` (table: tier, target buyer, included, limits, support, price)
- `## Price range and evidence` (floor, ceiling, evidence status)
- `## Risks and mitigations`
- `## Pricing page inputs`
- `## Validation plan` (table: method, question, sample, decision)

Keep the output under 900 words.

## Rules

- Do not invent conversion rates, ARPU, churn, competitor prices, or customer quotes. Mark unknowns as `[to verify]` or Hypothesis.
- Treat anchoring and decoy effects as hypotheses to test, not as proof of willingness to pay.
- Separate packaging (what is included), metric (what you charge for), and price point (how much).
