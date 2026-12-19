---
name: experiment-doc
description: Use when you have a growth or product test idea, a hypothesis to sharpen, or an experiment doc to score before running a test.
---

# Experiment Doc

## When to use this

Use this skill to decide whether a test is worth running and, if it is, to write the experiment brief. Do not use it to set OKRs or plan a launch; experiments feed those, they do not replace them.

## Read this first

Read `company-context.md` if it exists in the working directory. Use its ICP, positioning, and metrics to scope the audience and check whether the test matters. If a section is empty, ask once and continue.

## Inputs

Ask for or collect:

- Your role and the exact metric you want to change, with baseline and target
- The hypothesis: if we do X, then Y changes, because Z
- Audience size and weekly traffic per variant
- Evidence for the mechanism and results of prior tests

## Steps

1. **Name the metric and mechanism.** Write the metric with baseline and target, and state why the change should happen. Done when the metric is specific enough to measure and the mechanism is a causal claim, not a hunch.
2. **Check the scale and sample.** Calculate minimum detectable effect, sample size per variant, and weeks needed from the supplied traffic; show the formula and assumptions. Done when the result says whether the test can reach significance in a reasonable time or should be redesigned.
3. **Pressure-test the hypothesis.** Ask what evidence supports the mechanism, what would prove it wrong, and what nearby metrics could move the wrong way. Done when each answer is recorded or marked `[to verify]`.
4. **Check feasibility and risk.** Look for confounders (seasonality, concurrent launches), isolation problems, cost of a wrong result, and what happens if the result is inconclusive. Done when each risk has a control or a stop rule.
5. **Score rigor.** Score clarity (25%), measurability (25%), impact (20%), feasibility (20%), and learning value (10%). Done when the total is shown; 70 or above approves the brief, below 70 rejects it with specific fixes.
6. **Write the brief or rejection.** If approved, write objective, hypothesis, primary and guardrail metrics, audience, sample and duration, success and stop criteria, risks, and next steps. If rejected, name the failing gaps and the next move. Done when no weak experiment is written as a brief.

## Output format

Return markdown with these sections:

- `## Decision` (Approve or Reject, score out of 100)
- `## Rigor score` (table: dimension, weight, score, reason)
- `## Feasibility calculation` (baseline, target, MDE, sample per variant, weeks, formula, assumptions)
- `## Hypothesis pressure test`
- `## Experiment brief` (only when approved: objective, hypothesis, metrics, audience, sample and duration, success and stop criteria, risks, next steps)
- `## Gaps and fixes` (only when rejected)

Keep the output under 900 words.

## Rules

- Do not invent baselines, traffic, conversion rates, or prior results. Mark unknowns as `[to verify]`.
- State the sample-size formula and its assumptions; label the estimate approximate.
- Include at least one guardrail metric and a clear stop rule.
- Do not approve a test whose sample cannot support the target effect; recommend a larger change or a different method.
