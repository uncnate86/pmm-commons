---
name: pricing-sprint
description: Use when pricing or packaging needs a recommendation, an in-product upgrade moment, and a tested experiment plan before rollout.
---

# Pricing Sprint

One skill, one install: this bundle runs the pricing-to-test sequence and carries the three skill instructions it chains.

## Read first

Read these files inside this skill folder in order:

1. `references/pricing-strategy.md` before step 1.
2. `references/upgrade-conversion.md` before step 3.
3. `references/experiment-doc.md` before step 5.
4. `references/banned-words.md` before writing customer-facing copy.

If `company-context.md` exists in the working directory, read it and use its ICP, positioning, and approved proof. Ask once for missing required inputs, then wait.

## Inputs

Collect before starting:

- Product, current plans, prices, packaging, conversion, ARPU, churn, and the business goal
- ICP, value metric candidates, competitor pricing, and buyer feedback
- In-product limits or upgrade moments, current upgrade path, and traffic or account volume for a test
- Approved pricing constraints and team roles for owners

## Human checkpoints

- **After step 1:** stop and wait for the pricing owner to approve the value metric and tier direction before writing in-product prompts.
- **After step 5:** stop and wait for approval of the upgrade brief and experiment plan.
- Never change live prices, publish pages, or schedule anything. In an unattended proof run only, the caller may override the stops and ask you to mark each checkpoint `PENDING APPROVAL`.

## Steps

1. Run `pricing-strategy` per `references/pricing-strategy.md`. Done when the output has context and assumptions, one value metric with reason and risk, three tiers with target buyer and limits, a price range with floor and ceiling evidence, risks, pricing page inputs, and a validation plan. Every new price is labeled Hypothesis or Sourced.
2. **Checkpoint 1:** request approval of the value metric and tier direction. Done when approved with a name and date, or edits returned. Stop until approved.
3. Run `upgrade-conversion` per `references/upgrade-conversion.md` using the approved plans and an in-product limit or upgrade moment. If no in-product moment exists, mark this section `N/A: no in-product upgrade moment` and record it under gaps. Done when the brief has the upgrade moment, screen elements, two copy variants, primary and guardrail metrics, and risks with owners.
4. If the upgrade brief names a test with too little traffic, keep the pilot framing and say so. Done when the measurement plan states the sample limit.
5. Run `experiment-doc` per `references/experiment-doc.md` on the highest-value test from the earlier steps. Done when the output has the rigor score and decision, sample-size calculation with assumptions, primary and guardrail metrics, success and stop criteria, risks, and owner.
6. **Checkpoint 2:** request approval of the upgrade brief and experiment plan. Done when approved with a name and date, or edits returned.
7. Collect gaps and owners into one list. Done when every unproven price, conversion rate, or missing input has an owner and next question.

## Output format

Return one markdown file named `pricing-pack-<id>.md` with these sections in order:

- `## Pricing recommendation`
- `## Upgrade conversion brief`
- `## Experiment doc`
- `## Gaps and owners` (table: gap, why it matters, owner, next question)

Do not save a file unless asked.

## Rules

- Do not invent prices, conversion rates, ARPU, churn, competitor prices, or customer quotes. Mark unknowns `[to verify]` or Hypothesis.
- Do not change packaging inside the upgrade brief; route changes back to the pricing section.
- Do not promise a conversion lift without test evidence; state sample limits.
- Stop at both human checkpoints unless an unattended-run override is explicitly given.
