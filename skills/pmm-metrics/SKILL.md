---
name: pmm-metrics
description: Use when defining a North Star metric or building a focused product marketing scorecard for leadership.
---

# PMM Metrics Scorecard

## When to use this

Use this skill when you need to choose a North Star metric, replace a sprawling metrics list, or prepare a scorecard for leadership. Do not use it for quarterly OKRs once the metrics exist; set targets against this scorecard instead.

## Read this first

Read `company-context.md` if it exists in the working directory. Use its product, ICP, and proof points to judge whether a metric is a real leading indicator for the target segment. If a section is empty, ask once and continue.

## Inputs

Ask for or collect:

- Business model: how revenue is made and what customers do in the product
- Current metrics being tracked, if any
- Reporting cadence and audience (team or executive)
- Known current values and targets

## Steps

1. **Classify the business game.** Choose Attention, Transaction, or Productivity based on how customers get value. Done when one game is named with a one-sentence reason.
2. **Define the North Star metric.** Pick one metric that predicts customer value and revenue; test it against value, leading, actionable, understandable, measurable, hard to game, and owned. Done when the metric has a definition, current value, target (or `[to verify]`), and owner.
3. **Name 3 to 5 input metrics.** Pick the few metrics that most directly move the North Star. Done when each input has a definition, owner, cadence, and one sentence on how it moves the North Star.
4. **Build the scorecard.** Add 2 to 4 metrics each for Financial, Customer, Product and GTM, and Process and Growth, capped at 8 to 16 total. Done when every metric has definition, current value, target, weight, cadence, and owner, with unknowns marked `[to verify]`.
5. **Run the sprawl and vanity check.** Flag unowned metrics, vanity metrics, overlapping definitions, and metrics nobody updates. Done when each flag results in cut, merge, or fix, and the final list stays at 16 or fewer.
6. **Set the review rhythm.** State update cadence and the next review date. Done when the scorecard fits one page and one owner is named for keeping it current.

## Output format

Return markdown with these sections:

- `## North Star metric` (definition, current, target, owner)
- `## Input metrics` (table: metric, definition, how it moves the North Star, owner, cadence)
- `## Scorecard` (table: category, metric, current, target, weight, cadence, owner)
- `## Sprawl and ownership check`
- `## Review cadence`

Keep the scorecard to 8 to 16 metrics and the output under 900 words.

## Rules

- Do not invent current values, targets, benchmarks, or customer numbers. Mark unknowns as `[to verify]` or Gap.
- Report raw inputs for small samples; do not imply statistical confidence.
- Keep frequency, share, and target distinct; never present a target as a current value.
- Cut a metric when nobody owns it and nobody can act on it.
